import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative, resolve } from "node:path";
import { parseOutput } from "./code.js";
import { parseQbasic, runQbasic } from "./qbasic.js";

/**
 * Checks the program listings in Neponix resources (D-104).
 *
 *   npm run notes:check-code -- [content folder] [--only <text>]
 *
 * Every ```c listing with a main() is compiled with warnings as errors; if an ```output block
 * follows it, the program is run with the typed input (⟨ ⟩) and its output must match exactly.
 * C++ (```cpp) is compiled the same way. Every ```js listing is syntax-checked with Node and run
 * against its output block, with document.write, alert and prompt stood in for (pages that use the
 * DOM are only syntax-checked). Every ```qbasic listing is parsed, and run against its output block
 * by the interpreter in qbasic.ts (D-115); a ```text block titled with a file name (```text
 * MARKS.DAT) earlier in the same file is the data the program reads from that file. A listing in
 * any language titled "with bugs" (a debugging exercise) is skipped. It needs a C compiler
 * (cc) on the PATH, so it runs on a developer's machine rather than in the PDF build.
 */

interface Block {
  kind: string;
  title: string;
  content: string;
  line: number;
  /** The line of the closing fence. */
  end: number;
}

function blocks(text: string): Block[] {
  const out: Block[] = [];
  const lines = text.split("\n");
  for (let i = 0; i < lines.length; i++) {
    // A fence may be indented inside a list item (as on a model paper); its indent is removed.
    const open = /^(\s*)```(\S+)\s*(.*)$/.exec(lines[i] ?? "");
    if (!open) continue;
    const indent = open[1]?.length ?? 0;
    const start = i;
    const body: string[] = [];
    for (i++; i < lines.length && !/^\s*```\s*$/.test(lines[i] ?? ""); i++)
      body.push((lines[i] ?? "").slice(indent));
    out.push({
      kind: open[2] ?? "",
      title: (open[3] ?? "").trim(),
      content: body.join("\n"),
      line: start + 1,
      end: i + 1,
    });
  }
  return out;
}

function files(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    if (name.startsWith(".") || name === "dist" || name === "node_modules") continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) out.push(...files(path));
    else if (name.endsWith(".md")) out.push(path);
  }
  return out.sort();
}

/** C and C++ listings are compiled with warnings as errors. */
const COMPILERS: Record<string, { cmd: string; ext: string; flags: string[]; libs: string[] }> = {
  c: { cmd: "cc", ext: "c", flags: ["-std=c99", "-Wall", "-Wextra", "-Werror"], libs: ["-lm"] },
  cpp: { cmd: "c++", ext: "cpp", flags: ["-std=c++17", "-Wall", "-Wextra", "-Werror"], libs: [] },
};

/**
 * Browser JavaScript run under Node: document.write prints (<br> as a new line), alert prints a
 * line, and prompt shows its message and takes the next line of typed input.
 */
const BROWSER = `const __in = require("fs").readFileSync(0, "utf8").split("\\n"); let __at = 0;
globalThis.document = { write: (...a) => process.stdout.write(a.join("").replace(/<br\\s*\\/?>/gi, "\\n")),
  writeln: (...a) => process.stdout.write(a.join("") + "\\n") };
globalThis.alert = (m) => console.log(String(m));
globalThis.prompt = (m) => { process.stdout.write(String(m ?? "")); return __in[__at++] ?? ""; };
`;

const tidy = (s: string) =>
  s
    .replace(/\r/g, "")
    .split("\n")
    .map((l) => l.replace(/\s+$/, ""))
    .join("\n")
    .replace(/\s+$/, "");

function main() {
  const args = process.argv.slice(2);
  const base = process.env.INIT_CWD ?? process.cwd();
  const root = resolve(
    base,
    args.find((a, i) => !a.startsWith("--") && args[i - 1] !== "--only") ?? "content",
  );
  const only = args.includes("--only") ? (args[args.indexOf("--only") + 1] ?? "") : "";
  const work = mkdtempSync(join(tmpdir(), "neponix-code-"));
  let checked = 0;
  const failures: string[] = [];
  try {
    for (const file of files(root).filter((f) => !only || f.includes(only))) {
      const list = blocks(readFileSync(file, "utf8"));
      const disk = new Map<string, string>();
      for (const [i, b] of list.entries()) {
        if (b.kind === "text" && /^[\w-]+\.(dat|txt|csv)$/i.test(b.title))
          disk.set(b.title.toUpperCase(), b.content);
        // A listing titled "with bugs" is a debugging exercise: it is meant not to compile or run.
        if (/\bbugs?\b/i.test(b.title)) continue;
        const next = list[i + 1];
        // An output block belongs to the listing only when it follows it directly (a blank line apart).
        const output =
          next?.kind === "output" && next.line - b.end <= 2 ? parseOutput(next.content) : undefined;
        const where = `${relative(base, file)}:${b.line}`;
        const compiled = COMPILERS[b.kind];
        if (compiled && /\bmain\s*\(/.test(b.content)) {
          const src = join(work, `p${checked}.${compiled.ext}`);
          const exe = join(work, `p${checked}`);
          writeFileSync(src, b.content);
          const cc = spawnSync(compiled.cmd, [...compiled.flags, "-o", exe, src, ...compiled.libs], {
            encoding: "utf8",
          });
          checked++;
          if (cc.status !== 0) {
            failures.push(`${where}: does not compile\n${cc.stderr}`);
            continue;
          }
          if (!output) continue;
          // Programs run in the scratch folder, so a file they write (score.dat) never lands in the repo.
          const run = spawnSync(exe, [], { input: output.stdin, encoding: "utf8", timeout: 5000, cwd: work });
          if (tidy(run.stdout) !== tidy(output.stdout)) {
            failures.push(
              `${where}: output differs\n--- expected\n${tidy(output.stdout)}\n--- actual\n${tidy(run.stdout)}`,
            );
          }
        } else if (b.kind === "qbasic") {
          checked++;
          try {
            if (!output) parseQbasic(b.content);
            else {
              const run = runQbasic(b.content, output.stdin, new Map(disk));
              if (tidy(run.stdout) !== tidy(output.stdout))
                failures.push(
                  `${where}: output differs\n--- expected\n${tidy(output.stdout)}\n--- actual\n${tidy(run.stdout)}`,
                );
            }
          } catch (error) {
            failures.push(`${where}: ${(error as Error).message}`);
          }
        } else if (b.kind === "js") {
          const src = join(work, `p${checked}.js`);
          writeFileSync(src, BROWSER + b.content);
          checked++;
          const syntax = spawnSync(process.execPath, ["--check", src], { encoding: "utf8" });
          if (syntax.status !== 0) {
            failures.push(`${where}: JavaScript syntax error\n${syntax.stderr}`);
            continue;
          }
          // document.write, alert and prompt are stood in for; real page work (the DOM) is not run.
          if (!output || /getElementById|querySelector|innerHTML|addEventListener|\bwindow\b/.test(b.content))
            continue;
          const run = spawnSync(process.execPath, [src], {
            input: output.stdin,
            encoding: "utf8",
            timeout: 5000,
            cwd: work,
          });
          if (tidy(run.stdout) !== tidy(output.stdout)) {
            failures.push(
              `${where}: output differs\n--- expected\n${tidy(output.stdout)}\n--- actual\n${tidy(run.stdout)}`,
            );
          }
        }
      }
    }
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
  if (failures.length) {
    console.error(failures.join("\n\n"));
    console.error(`\n${failures.length} of ${checked} listings failed.`);
    process.exit(1);
  }
  console.log(`${checked} listings compiled or checked; every output matches.`);
}

try {
  execFileSync("cc", ["--version"], { stdio: "ignore" });
} catch {
  console.error("No C compiler (cc) found: install one to check C listings.");
  process.exit(1);
}
main();
