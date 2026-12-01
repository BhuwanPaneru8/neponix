import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative, resolve } from "node:path";
import { parseOutput } from "./code.js";

/**
 * Checks the program listings in Neponix resources (D-104).
 *
 *   npm run notes:check-code -- [content folder] [--only <text>]
 *
 * Every ```c listing with a main() is compiled with warnings as errors; if an ```output block
 * follows it, the program is run with the typed input (⟨ ⟩) and its output must match exactly.
 * C++ (```cpp) is compiled the same way. Every ```js listing is syntax-checked with Node and run
 * against its output block, with document.write, alert and prompt stood in for (pages that use the
 * DOM are only syntax-checked). It needs a C compiler
 * (cc) on the PATH, so it runs on a developer's machine rather than in the PDF build.
 */

interface Block {
  kind: string;
  content: string;
  line: number;
}

function blocks(text: string): Block[] {
  const out: Block[] = [];
  const lines = text.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const open = /^```(\S+)/.exec(lines[i] ?? "");
    if (!open) continue;
    const start = i;
    const body: string[] = [];
    for (i++; i < lines.length && !/^```\s*$/.test(lines[i] ?? ""); i++) body.push(lines[i] ?? "");
    out.push({ kind: open[1] ?? "", content: body.join("\n"), line: start + 1 });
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
      for (const [i, b] of list.entries()) {
        const next = list[i + 1];
        const output = next?.kind === "output" ? parseOutput(next.content) : undefined;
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
