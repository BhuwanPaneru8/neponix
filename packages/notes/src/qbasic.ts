/**
 * A small QBASIC interpreter for checking the programs in Neponix resources (D-115).
 *
 * SEE Computer Science is taught in QBASIC, and its exam asks students to trace programs and write
 * their output. A wrong output in a study note teaches the wrong thing, so every ```qbasic listing
 * followed by an ```output block is run here by `npm run notes:check-code`, as C listings are
 * compiled and run (D-104).
 *
 * It covers the language the SEE course uses: PRINT (with ; , TAB and SPC), INPUT, LINE INPUT,
 * assignment, IF (single-line and block), FOR, WHILE, DO, SELECT CASE, SUB and FUNCTION (arguments
 * passed by reference, as QBASIC does), DIM and DIM SHARED, CONST, SWAP, arrays, the string and
 * maths functions, and sequential files (OPEN, WRITE #, PRINT #, INPUT #, LINE INPUT #, EOF, CLOSE,
 * KILL, NAME). Numbers print as QBASIC prints them: a leading space or minus sign, a trailing space,
 * seven significant digits for single precision and no zero before the decimal point (.5).
 * GOTO jumps to a label in the same or an enclosing block. It refuses what it cannot reproduce
 * exactly (RND, TIMER, DATE$, GOSUB, very large or very small
 * single-precision numbers) rather than guessing.
 */

export interface QbasicRun {
  /** Everything the program printed to the screen. */
  stdout: string;
  /** The files after the run, by upper-case name. */
  files: Map<string, string>;
}

type Val = number | string;
type NumType = "i" | "l" | "s" | "d";
type Type = NumType | "$";

interface Tok {
  t: "num" | "str" | "id" | "op";
  v: string;
  n?: number;
  line: number;
}

type Expr =
  | { k: "num"; v: number; type: NumType }
  | { k: "str"; v: string }
  | { k: "var"; name: string }
  | { k: "idx"; name: string; args: Expr[] }
  | { k: "arr"; name: string }
  | { k: "un"; op: string; a: Expr }
  | { k: "bin"; op: string; a: Expr; b: Expr }
  | { k: "paren"; a: Expr };

interface Target {
  name: string;
  args?: Expr[] | undefined;
}

type PrintItem = { e: Expr } | { sep: ";" | "," } | { tab: Expr } | { spc: Expr };

type CaseTest = { is: string; e: Expr } | { from: Expr; to: Expr } | { e: Expr };

type Stmt = { line: number } & (
  | { k: "end" }
  | { k: "print"; file?: Expr | undefined; items: PrintItem[] }
  | { k: "write"; file?: Expr | undefined; items: Expr[] }
  | { k: "input"; file?: Expr | undefined; prompt?: string | undefined; question: boolean; targets: Target[] }
  | {
      k: "lineinput";
      file?: Expr | undefined;
      prompt?: string | undefined;
      question: boolean;
      target: Target;
    }
  | { k: "let"; target: Target; e: Expr }
  | { k: "if"; branches: { cond: Expr; body: Stmt[] }[]; other: Stmt[] }
  | { k: "for"; v: string; from: Expr; to: Expr; step?: Expr | undefined; body: Stmt[] }
  | { k: "while"; cond: Expr; body: Stmt[] }
  | {
      k: "do";
      pre?: { until: boolean; cond: Expr } | undefined;
      post?: { until: boolean; cond: Expr } | undefined;
      body: Stmt[];
    }
  | { k: "select"; e: Expr; cases: { tests: CaseTest[] | "else"; body: Stmt[] }[] }
  | { k: "call"; name: string; args: Expr[] }
  | { k: "exit"; what: string }
  | { k: "dim"; shared: boolean; items: { name: string; dims?: [Expr | undefined, Expr][] | undefined }[] }
  | { k: "shared"; names: string[] }
  | { k: "const"; items: { name: string; e: Expr }[] }
  | { k: "swap"; a: Target; b: Target }
  | { k: "open"; file: Expr; mode: Expr | string; num: Expr }
  | { k: "close"; nums: Expr[] }
  | { k: "kill"; file: Expr }
  | { k: "name"; from: Expr; to: Expr }
  | { k: "read"; targets: Target[] }
  | { k: "restore" }
  | { k: "label"; name: string }
  | { k: "goto"; name: string }
);

interface Param {
  name: string;
  array: boolean;
}

interface Proc {
  name: string;
  params: Param[];
  body: Stmt[];
  fn: boolean;
}

export class QbasicError extends Error {}

const KEYWORDS = new Set(
  "AND OR NOT XOR MOD THEN ELSE ELSEIF TO STEP AS IS".split(" ").concat("UNTIL WHILE".split(" ")),
);

/* ------------------------------------------------------------------ lexer */

function lex(source: string): Tok[][] {
  return source.split(/\r?\n/).map((text, i) => {
    const line = i + 1;
    const out: Tok[] = [];
    let p = 0;
    while (p < text.length) {
      const c = text[p] ?? "";
      if (c === " " || c === "\t") {
        p++;
      } else if (c === "'") {
        break;
      } else if (c === '"') {
        const end = text.indexOf('"', p + 1);
        if (end < 0) throw new QbasicError(`line ${line}: a string is not closed`);
        out.push({ t: "str", v: text.slice(p + 1, end), line });
        p = end + 1;
      } else if (/[0-9]/.test(c) || (c === "." && /[0-9]/.test(text[p + 1] ?? ""))) {
        const m = /^(\d*\.?\d*(?:[ED][+-]?\d+)?)([%&!#]?)/i.exec(text.slice(p));
        const raw = m?.[1] ?? "";
        out.push({ t: "num", v: raw + (m?.[2] ?? ""), n: Number(raw.replace(/d/i, "e")), line });
        p += (m?.[0] ?? "x").length;
      } else if (/[A-Za-z]/.test(c)) {
        const m = /^[A-Za-z][A-Za-z0-9.]*[$%&!#]?/.exec(text.slice(p));
        const word = (m?.[0] ?? c).toUpperCase();
        p += word.length;
        if (word === "REM") break;
        out.push({ t: "id", v: word, line });
        if (word === "DATA") {
          // DATA items keep their case and may be unquoted text, so the rest of the line is kept whole.
          out.push({ t: "str", v: text.slice(p), line });
          break;
        }
      } else {
        const two = text.slice(p, p + 2);
        if (["<=", ">=", "<>", "=<", "=>", "><"].includes(two)) {
          out.push({
            t: "op",
            v: two === "=<" ? "<=" : two === "=>" ? ">=" : two === "><" ? "<>" : two,
            line,
          });
          p += 2;
        } else if ("+-*/\\^(),;:=<>#".includes(c)) {
          out.push({ t: "op", v: c, line });
          p++;
        } else {
          throw new QbasicError(`line ${line}: unexpected character ${c}`);
        }
      }
    }
    return out;
  });
}

/* ----------------------------------------------------------------- parser */

class Parser {
  li = 0;
  p = 0;
  readonly procs = new Map<string, Proc>();
  readonly types = new Map<string, Type>();
  /** DATA items in program order, as written. */
  readonly data: { text: string; quoted: boolean }[] = [];
  private readonly procNames = new Set<string>();

  constructor(private readonly lines: Tok[][]) {
    for (const toks of lines) {
      const [a, b] = toks;
      if (a?.t === "id" && (a.v === "SUB" || a.v === "FUNCTION") && b?.t === "id") this.procNames.add(b.v);
    }
  }

  private get line(): number {
    return this.lines[this.li]?.[0]?.line ?? this.li + 1;
  }

  private fail(message: string): never {
    throw new QbasicError(`line ${this.line}: ${message}`);
  }

  private peek(ahead = 0): Tok | undefined {
    return this.lines[this.li]?.[this.p + ahead];
  }

  private next(): Tok {
    const t = this.peek();
    if (!t) this.fail("the statement ends too early");
    this.p++;
    return t;
  }

  private is(v: string, ahead = 0): boolean {
    const t = this.peek(ahead);
    return !!t && (t.t === "op" || t.t === "id") && t.v === v;
  }

  private accept(v: string): boolean {
    if (!this.is(v)) return false;
    this.p++;
    return true;
  }

  private expect(v: string): void {
    if (!this.accept(v)) this.fail(`expected ${v}${this.peek() ? ` before ${this.peek()?.v}` : ""}`);
  }

  private atEnd(): boolean {
    return this.p >= (this.lines[this.li]?.length ?? 0) || this.is(":");
  }

  private name(): string {
    const t = this.next();
    if (t.t !== "id" || KEYWORDS.has(t.v)) this.fail(`expected a name, found ${t.v}`);
    return t.v;
  }

  program(): Stmt[] {
    return this.block([]);
  }

  /** The keyword that starts the next statement, with END joined to what it ends. */
  private head(): string {
    const t = this.peek();
    if (t?.t !== "id") return "";
    const after = this.peek(1);
    if (t.v === "END" && after?.t === "id" && ["IF", "SELECT", "SUB", "FUNCTION"].includes(after.v))
      return `END ${after.v}`;
    return t.v;
  }

  private block(stops: string[]): Stmt[] {
    const out: Stmt[] = [];
    for (;;) {
      while (this.li < this.lines.length && (this.p >= (this.lines[this.li]?.length ?? 0) || this.is(":"))) {
        if (this.is(":")) this.p++;
        else {
          this.li++;
          this.p = 0;
        }
      }
      if (this.li >= this.lines.length) {
        if (stops.length)
          throw new QbasicError(`missing ${stops[stops.length - 1]} at the end of the program`);
        return out;
      }
      if (stops.includes(this.head())) return out;
      const s = this.statement();
      if (s) out.push(s);
      if (!this.atEnd()) this.fail(`unexpected ${this.peek()?.v}`);
    }
  }

  /** Statements on the rest of the line, for a single-line IF. */
  private inline(stopAtElse: boolean): Stmt[] {
    const out: Stmt[] = [];
    for (;;) {
      if (stopAtElse && this.is("ELSE")) return out;
      if (this.p >= (this.lines[this.li]?.length ?? 0)) return out;
      if (this.accept(":")) continue;
      const s = this.statement();
      if (s) out.push(s);
    }
  }

  private skipRest(): void {
    while (!this.atEnd()) this.p++;
  }

  private fileNum(): Expr | undefined {
    if (!this.accept("#")) return undefined;
    const e = this.expr();
    this.expect(",");
    return e;
  }

  private target(): Target {
    const name = this.name();
    if (this.accept("(")) {
      const args = this.args(")");
      return { name, args };
    }
    return { name };
  }

  private args(close: string): Expr[] {
    const out: Expr[] = [];
    if (this.accept(close)) return out;
    do out.push(this.expr());
    while (this.accept(","));
    this.expect(close);
    return out;
  }

  private declareType(name: string): void {
    if (!this.accept("AS")) return;
    const t = this.name();
    const map: Record<string, Type> = { INTEGER: "i", LONG: "l", SINGLE: "s", DOUBLE: "d", STRING: "$" };
    const type = map[t];
    if (!type) this.fail(`unknown type ${t}`);
    this.types.set(name, type);
  }

  private statement(): Stmt | undefined {
    const t = this.peek();
    const line = t?.line ?? this.line;
    if (!t) return undefined;
    if (t.t !== "id") this.fail(`a statement cannot start with ${t.v}`);
    const k = t.v;
    // A label ("AA:") is a name followed by a colon at the start of a line.
    if (this.p === 0 && this.is(":", 1) && !KEYWORDS.has(k) && !["CLS", "END", "PRINT"].includes(k)) {
      this.p++;
      return { k: "label", name: k, line };
    }
    switch (k) {
      case "CLS":
      case "BEEP":
      case "LOCATE":
      case "COLOR":
      case "SCREEN":
      case "WIDTH":
      case "DECLARE":
      case "DEFINT":
      case "OPTION":
        this.skipRest();
        return undefined;
      case "RANDOMIZE":
        return this.fail(
          "RANDOMIZE and RND give different numbers on every run, so their output cannot be checked",
        );
      case "GOTO":
        this.p++;
        return { k: "goto", name: this.next().v, line };
      case "GOSUB":
      case "RETURN":
        return this.fail(`${k} is not used in Neponix programs: use loops, SUB and FUNCTION`);
      case "END":
        if (this.head() !== "END") this.fail(`${this.head()} without its start`);
        this.p++;
        return { k: "end", line };
      case "STOP":
      case "SYSTEM":
        this.p++;
        return { k: "end", line };
      case "PRINT": {
        this.p++;
        const file = this.fileNum();
        const items: PrintItem[] = [];
        while (!this.atEnd() && !this.is("ELSE")) {
          if (this.accept(";")) items.push({ sep: ";" });
          else if (this.accept(",")) items.push({ sep: "," });
          else if (this.is("TAB") && this.is("(", 1)) {
            this.p += 2;
            items.push({ tab: this.expr() });
            this.expect(")");
          } else if (this.is("SPC") && this.is("(", 1)) {
            this.p += 2;
            items.push({ spc: this.expr() });
            this.expect(")");
          } else items.push({ e: this.expr() });
        }
        return { k: "print", file, items, line };
      }
      case "WRITE": {
        this.p++;
        const file = this.fileNum();
        const items: Expr[] = [];
        if (!this.atEnd())
          do items.push(this.expr());
          while (this.accept(","));
        return { k: "write", file, items, line };
      }
      case "INPUT":
      case "LINE": {
        this.p++;
        if (k === "LINE") this.expect("INPUT");
        const file = this.fileNum();
        let prompt: string | undefined;
        let question = true;
        if (!file && this.peek()?.t === "str" && (this.is(";", 1) || this.is(",", 1))) {
          prompt = this.next().v;
          question = this.next().v === ";";
        }
        if (k === "LINE")
          return { k: "lineinput", file, prompt, question: false, target: this.target(), line };
        const targets: Target[] = [];
        do targets.push(this.target());
        while (this.accept(","));
        return { k: "input", file, prompt, question, targets, line };
      }
      case "LET":
        this.p++;
        return this.assignment(line);
      case "DATA": {
        this.p++;
        for (const item of this.next().v.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/)) {
          const t = item.trim();
          const q = /^"(.*)"$/.exec(t);
          this.data.push(q ? { text: q[1] ?? "", quoted: true } : { text: t, quoted: false });
        }
        return undefined;
      }
      case "READ": {
        this.p++;
        const targets: Target[] = [];
        do targets.push(this.target());
        while (this.accept(","));
        return { k: "read", targets, line };
      }
      case "RESTORE":
        this.p++;
        return { k: "restore", line };
      case "IF":
        return this.ifStatement(line);
      case "FOR": {
        this.p++;
        const v = this.name();
        this.expect("=");
        const from = this.expr();
        this.expect("TO");
        const to = this.expr();
        const step = this.accept("STEP") ? this.expr() : undefined;
        const body = this.block(["NEXT"]);
        this.expect("NEXT");
        if (!this.atEnd() && this.peek()?.t === "id") {
          const closes = this.name();
          if (closes !== v) this.fail(`NEXT ${closes} closes FOR ${v}`);
        }
        return { k: "for", v, from, to, step, body, line };
      }
      case "WHILE": {
        this.p++;
        const cond = this.expr();
        const body = this.block(["WEND"]);
        this.expect("WEND");
        return { k: "while", cond, body, line };
      }
      case "DO": {
        this.p++;
        let pre: { until: boolean; cond: Expr } | undefined;
        if (this.is("WHILE") || this.is("UNTIL"))
          pre = { until: this.next().v === "UNTIL", cond: this.expr() };
        const body = this.block(["LOOP"]);
        this.expect("LOOP");
        let post: { until: boolean; cond: Expr } | undefined;
        if (this.is("WHILE") || this.is("UNTIL"))
          post = { until: this.next().v === "UNTIL", cond: this.expr() };
        return { k: "do", pre, post, body, line };
      }
      case "SELECT": {
        this.p++;
        this.expect("CASE");
        const e = this.expr();
        const cases: { tests: CaseTest[] | "else"; body: Stmt[] }[] = [];
        this.block(["CASE", "END SELECT"]);
        while (this.head() === "CASE") {
          this.p++;
          let tests: CaseTest[] | "else";
          if (this.accept("ELSE")) tests = "else";
          else {
            tests = [];
            do {
              if (this.accept("IS")) {
                const op = this.next().v;
                if (!["=", "<>", "<", ">", "<=", ">="].includes(op))
                  this.fail(`CASE IS needs a comparison, not ${op}`);
                tests.push({ is: op, e: this.expr() });
              } else {
                const from = this.expr();
                if (this.accept("TO")) tests.push({ from, to: this.expr() });
                else tests.push({ e: from });
              }
            } while (this.accept(","));
          }
          cases.push({ tests, body: this.block(["CASE", "END SELECT"]) });
        }
        this.p += 2;
        return { k: "select", e, cases, line };
      }
      case "SUB":
      case "FUNCTION": {
        this.p++;
        const name = this.name();
        const params: Param[] = [];
        if (this.accept("(") && !this.accept(")")) {
          do {
            const pn = this.name();
            const array = this.accept("(");
            if (array) this.expect(")");
            this.declareType(pn);
            params.push({ name: pn, array });
          } while (this.accept(","));
          this.expect(")");
        }
        this.accept("STATIC");
        const body = this.block([`END ${k}`]);
        this.p += 2;
        this.procs.set(name, { name, params, body, fn: k === "FUNCTION" });
        return undefined;
      }
      case "CALL": {
        this.p++;
        const name = this.name();
        const args = this.accept("(") ? this.args(")") : [];
        return { k: "call", name, args, line };
      }
      case "EXIT":
        this.p++;
        return { k: "exit", what: this.name(), line };
      case "DIM":
      case "REDIM": {
        this.p++;
        const shared = this.accept("SHARED");
        const items: { name: string; dims?: [Expr | undefined, Expr][] | undefined }[] = [];
        do {
          const name = this.name();
          let dims: [Expr | undefined, Expr][] | undefined;
          if (this.accept("(")) {
            dims = [];
            do {
              const a = this.expr();
              dims.push(this.accept("TO") ? [a, this.expr()] : [undefined, a]);
            } while (this.accept(","));
            this.expect(")");
          }
          this.declareType(name);
          items.push({ name, dims });
        } while (this.accept(","));
        return { k: "dim", shared, items, line };
      }
      case "SHARED": {
        this.p++;
        const names: string[] = [];
        do {
          const n = this.name();
          if (this.accept("(")) this.expect(")");
          this.declareType(n);
          names.push(n);
        } while (this.accept(","));
        return { k: "shared", names, line };
      }
      case "CONST": {
        this.p++;
        const items: { name: string; e: Expr }[] = [];
        do {
          const name = this.name();
          this.expect("=");
          items.push({ name, e: this.expr() });
        } while (this.accept(","));
        return { k: "const", items, line };
      }
      case "SWAP": {
        this.p++;
        const a = this.target();
        this.expect(",");
        return { k: "swap", a, b: this.target(), line };
      }
      case "OPEN": {
        this.p++;
        const first = this.expr();
        if (this.accept(",")) {
          // OPEN "O", #1, "FILE.DAT"
          this.accept("#");
          const num = this.expr();
          this.expect(",");
          return { k: "open", file: this.expr(), mode: first, num, line };
        }
        this.expect("FOR");
        const mode = this.name();
        if (!["INPUT", "OUTPUT", "APPEND"].includes(mode))
          this.fail(`files are opened FOR INPUT, OUTPUT or APPEND, not ${mode}`);
        this.expect("AS");
        this.accept("#");
        return { k: "open", file: first, mode, num: this.expr(), line };
      }
      case "CLOSE": {
        this.p++;
        const nums: Expr[] = [];
        while (!this.atEnd()) {
          this.accept("#");
          nums.push(this.expr());
          this.accept(",");
        }
        return { k: "close", nums, line };
      }
      case "KILL":
        this.p++;
        return { k: "kill", file: this.expr(), line };
      case "NAME": {
        this.p++;
        const from = this.expr();
        this.expect("AS");
        return { k: "name", from, to: this.expr(), line };
      }
      default:
        if (this.procNames.has(k) && !this.is("=", 1)) {
          this.p++;
          const args: Expr[] = [];
          if (!this.atEnd())
            do args.push(this.expr());
            while (this.accept(","));
          return { k: "call", name: k, args, line };
        }
        return this.assignment(line);
    }
  }

  private assignment(line: number): Stmt {
    const target = this.target();
    this.expect("=");
    return { k: "let", target, e: this.expr(), line };
  }

  private ifStatement(line: number): Stmt {
    this.p++;
    const cond = this.expr();
    this.expect("THEN");
    if (this.p < (this.lines[this.li]?.length ?? 0)) {
      const body = this.inline(true);
      const other = this.accept("ELSE") ? this.inline(false) : [];
      return { k: "if", branches: [{ cond, body }], other, line };
    }
    const branches = [{ cond, body: this.block(["ELSEIF", "ELSE", "END IF"]) }];
    let other: Stmt[] = [];
    for (;;) {
      const h = this.head();
      if (h === "ELSEIF") {
        this.p++;
        const c = this.expr();
        this.expect("THEN");
        branches.push({ cond: c, body: this.block(["ELSEIF", "ELSE", "END IF"]) });
      } else if (h === "ELSE") {
        this.p++;
        other = this.block(["END IF"]);
      } else {
        this.p += 2;
        return { k: "if", branches, other, line };
      }
    }
  }

  /* expressions, lowest precedence first */
  expr(): Expr {
    let a = this.and();
    while (this.is("OR") || this.is("XOR")) {
      const op = this.next().v;
      a = { k: "bin", op, a, b: this.and() };
    }
    return a;
  }

  private and(): Expr {
    let a = this.not();
    while (this.accept("AND")) a = { k: "bin", op: "AND", a, b: this.not() };
    return a;
  }

  private not(): Expr {
    if (this.accept("NOT")) return { k: "un", op: "NOT", a: this.not() };
    return this.rel();
  }

  private rel(): Expr {
    let a = this.add();
    while (["=", "<>", "<", ">", "<=", ">="].some((o) => this.is(o))) {
      const op = this.next().v;
      a = { k: "bin", op, a, b: this.add() };
    }
    return a;
  }

  private add(): Expr {
    let a = this.mod();
    while (this.is("+") || this.is("-")) {
      const op = this.next().v;
      a = { k: "bin", op, a, b: this.mod() };
    }
    return a;
  }

  private mod(): Expr {
    let a = this.idiv();
    while (this.accept("MOD")) a = { k: "bin", op: "MOD", a, b: this.idiv() };
    return a;
  }

  private idiv(): Expr {
    let a = this.mul();
    while (this.accept("\\")) a = { k: "bin", op: "\\", a, b: this.mul() };
    return a;
  }

  private mul(): Expr {
    let a = this.neg();
    while (this.is("*") || this.is("/")) {
      const op = this.next().v;
      a = { k: "bin", op, a, b: this.neg() };
    }
    return a;
  }

  private neg(): Expr {
    if (this.accept("-")) return { k: "un", op: "-", a: this.neg() };
    if (this.accept("+")) return this.neg();
    return this.pow();
  }

  private pow(): Expr {
    let a = this.atom();
    while (this.accept("^")) {
      const b = this.accept("-") ? ({ k: "un", op: "-", a: this.atom() } as Expr) : this.atom();
      a = { k: "bin", op: "^", a, b };
    }
    return a;
  }

  private atom(): Expr {
    const t = this.next();
    if (t.t === "num") {
      const n = t.n ?? 0;
      const type: NumType = t.v.endsWith("#")
        ? "d"
        : Number.isInteger(n) && !t.v.includes(".") && Math.abs(n) <= 32767
          ? "i"
          : Number.isInteger(n) && !t.v.includes(".") && Math.abs(n) <= 2147483647
            ? "l"
            : "s";
      return { k: "num", v: n, type };
    }
    if (t.t === "str") return { k: "str", v: t.v };
    if (t.t === "op" && t.v === "(") {
      const a = this.expr();
      this.expect(")");
      return { k: "paren", a };
    }
    if (t.t !== "id" || KEYWORDS.has(t.v)) this.fail(`unexpected ${t.v} in an expression`);
    if (this.accept("(")) {
      if (this.accept(")")) return { k: "arr", name: t.v };
      return { k: "idx", name: t.v, args: this.args(")") };
    }
    return { k: "var", name: t.v };
  }
}

/* ---------------------------------------------------------------- runtime */

interface Ref {
  get(): Val;
  set(v: Val): void;
}

interface Arr {
  bounds: [number, number][];
  data: Map<string, Val>;
  type: Type;
}

class Scope {
  vars = new Map<string, Ref>();
  arrays = new Map<string, Arr>();
  shared = new Set<string>();
  constructor(readonly global: boolean) {}
}

class Exit {
  constructor(readonly what: string) {}
}
class End {}
class Goto {
  constructor(readonly name: string) {}
}

interface Handle {
  name: string;
  mode: "INPUT" | "OUTPUT" | "APPEND";
  pos: number;
  col: number;
}

const BUILTIN_TYPES: Record<string, Type | "arg"> = {
  LEN: "i",
  ASC: "i",
  INSTR: "i",
  EOF: "i",
  SGN: "i",
  CINT: "i",
  INT: "arg",
  FIX: "arg",
  ABS: "arg",
  VAL: "d",
  SQR: "s",
  LEFT$: "$",
  RIGHT$: "$",
  MID$: "$",
  UCASE$: "$",
  LCASE$: "$",
  LTRIM$: "$",
  RTRIM$: "$",
  STR$: "$",
  CHR$: "$",
  SPACE$: "$",
  STRING$: "$",
};

const RANK: NumType[] = ["i", "l", "s", "d"];

/** Rounds half to even, as QBASIC's CINT and integer assignment do. */
function cint(n: number): number {
  const f = Math.floor(n);
  const d = n - f;
  if (d > 0.5) return f + 1;
  if (d < 0.5) return f;
  return f % 2 === 0 ? f : f + 1;
}

/** A number as QBASIC writes it, without the sign space. */
export function formatNumber(n: number, type: NumType = "s"): string {
  const sign = n < 0 ? "-" : "";
  const a = Math.abs(n);
  if (type === "i" || type === "l") return sign + String(a);
  if (a === 0) return "0";
  const digits = type === "d" ? 16 : 7;
  const limit = type === "d" ? 1e16 : 1e7;
  const rounded = Number(a.toPrecision(digits));
  if (rounded >= limit || rounded < 0.01)
    throw new QbasicError(
      `${n} would print in E notation; Neponix programs keep numbers between .01 and ${limit}`,
    );
  let s = String(rounded);
  if (s.startsWith("0.")) s = s.slice(1);
  return sign + s;
}

class Machine {
  out = "";
  col = 0;
  steps = 0;
  readonly global = new Scope(true);
  readonly consts = new Map<string, Val>();
  readonly handles = new Map<number, Handle>();
  data: { text: string; quoted: boolean }[] = [];
  private dataAt = 0;
  private input: string[];

  constructor(
    private readonly procs: Map<string, Proc>,
    private readonly types: Map<string, Type>,
    stdin: string,
    readonly files: Map<string, string>,
  ) {
    this.input = stdin.split("\n");
    if (this.input[this.input.length - 1] === "") this.input.pop();
  }

  private fail(line: number, message: string): never {
    throw new QbasicError(`line ${line}: ${message}`);
  }

  typeOf(name: string): Type {
    const declared = this.types.get(name);
    if (declared) return declared;
    const last = name[name.length - 1];
    return last === "$" ? "$" : last === "%" ? "i" : last === "&" ? "l" : last === "#" ? "d" : "s";
  }

  private coerce(name: string, v: Val, line: number): Val {
    const type = this.typeOf(name);
    if (type === "$") {
      if (typeof v !== "string") this.fail(line, `type mismatch: ${name} holds text, not a number`);
      return v;
    }
    if (typeof v !== "number") this.fail(line, `type mismatch: ${name} holds a number, not text`);
    if (type === "i" || type === "l") {
      const r = cint(v);
      const max = type === "i" ? 32767 : 2147483647;
      if (r > max || r < -max - 1) this.fail(line, `overflow: ${r} does not fit in ${name}`);
      return r;
    }
    return v;
  }

  private isShared(scope: Scope, name: string): boolean {
    return !scope.global && (scope.shared.has(name) || this.global.shared.has(name));
  }

  private ref(scope: Scope, name: string, line: number): Ref {
    if (this.consts.has(name)) {
      const v = this.consts.get(name) as Val;
      return { get: () => v, set: () => this.fail(line, `${name} is a CONST and cannot change`) };
    }
    const own = scope.vars.get(name);
    if (own) return own;
    const home = this.isShared(scope, name) ? this.global : scope;
    let r = home.vars.get(name);
    if (!r) {
      let value: Val = this.typeOf(name) === "$" ? "" : 0;
      r = {
        get: () => value,
        set: (v: Val) => {
          value = this.coerce(name, v, line);
        },
      };
      home.vars.set(name, r);
    }
    return r;
  }

  private array(scope: Scope, name: string, line: number, dims = 1): Arr {
    const own = scope.arrays.get(name);
    if (own) return own;
    const home = this.isShared(scope, name) ? this.global : scope;
    let a = home.arrays.get(name);
    if (!a) {
      a = {
        bounds: Array.from({ length: dims }, () => [0, 10] as [number, number]),
        data: new Map(),
        type: this.typeOf(name),
      };
      home.arrays.set(name, a);
    }
    if (a.bounds.length !== dims) this.fail(line, `${name} has ${a.bounds.length} dimension(s)`);
    return a;
  }

  private element(scope: Scope, name: string, args: Expr[], line: number): Ref {
    const a = this.array(scope, name, line, args.length);
    const idx = args.map((e, i) => {
      const n = cint(this.num(this.eval(e, scope, line), line));
      const [lo, hi] = a.bounds[i] ?? [0, 10];
      if (n < lo || n > hi) this.fail(line, `subscript out of range: ${name}(${n})`);
      return n;
    });
    const key = idx.join(",");
    return {
      get: () => a.data.get(key) ?? (a.type === "$" ? "" : 0),
      set: (v: Val) => {
        a.data.set(key, this.coerce(name, v, line));
      },
    };
  }

  private targetRef(t: Target, scope: Scope, line: number): Ref {
    return t.args ? this.element(scope, t.name, t.args, line) : this.ref(scope, t.name, line);
  }

  private num(v: Val, line: number): number {
    if (typeof v !== "number") this.fail(line, "type mismatch: a number is needed here");
    return v;
  }

  private str(v: Val, line: number): string {
    if (typeof v !== "string") this.fail(line, "type mismatch: text is needed here");
    return v;
  }

  /** The type QBASIC gives an expression, which decides how its value prints. */
  typeOfExpr(e: Expr): Type {
    switch (e.k) {
      case "num":
        return e.type;
      case "str":
        return "$";
      case "var":
      case "arr":
        return this.typeOf(e.name);
      case "idx": {
        const b = BUILTIN_TYPES[e.name];
        if (b === "arg") return e.args[0] ? this.typeOfExpr(e.args[0]) : "s";
        if (b && !this.procs.has(e.name)) return b;
        return this.typeOf(e.name);
      }
      case "paren":
        return this.typeOfExpr(e.a);
      case "un":
        return e.op === "NOT" ? "i" : this.typeOfExpr(e.a);
      case "bin": {
        const a = this.typeOfExpr(e.a);
        const b = this.typeOfExpr(e.b);
        if (a === "$" || b === "$") return ["+"].includes(e.op) ? "$" : "i";
        if (["=", "<>", "<", ">", "<=", ">=", "AND", "OR", "XOR"].includes(e.op)) return "i";
        if (e.op === "\\" || e.op === "MOD") return a === "i" && b === "i" ? "i" : "l";
        if (e.op === "/" || e.op === "^") return a === "d" || b === "d" ? "d" : "s";
        return RANK[Math.max(RANK.indexOf(a), RANK.indexOf(b))] ?? "s";
      }
    }
  }

  eval(e: Expr, scope: Scope, line: number): Val {
    switch (e.k) {
      case "num":
      case "str":
        return e.v;
      case "paren":
        return this.eval(e.a, scope, line);
      case "arr":
        return this.fail(line, `${e.name}() is a whole array: pass it to a SUB or FUNCTION`);
      case "var": {
        const p = this.procs.get(e.name);
        if (p?.fn) return this.call(p, [], scope, line);
        return this.ref(scope, e.name, line).get();
      }
      case "idx": {
        const p = this.procs.get(e.name);
        if (p?.fn) return this.call(p, e.args, scope, line);
        if (e.name in BUILTIN_TYPES && !scope.arrays.has(e.name) && !this.global.arrays.has(e.name))
          return this.builtin(
            e.name,
            e.args.map((a) => this.eval(a, scope, line)),
            line,
          );
        return this.element(scope, e.name, e.args, line).get();
      }
      case "un": {
        const a = this.num(this.eval(e.a, scope, line), line);
        return e.op === "-" ? -a : ~cint(a);
      }
      case "bin":
        return this.binary(e.op, this.eval(e.a, scope, line), this.eval(e.b, scope, line), line);
    }
  }

  private binary(op: string, a: Val, b: Val, line: number): Val {
    if (["=", "<>", "<", ">", "<=", ">="].includes(op)) {
      if (typeof a !== typeof b) this.fail(line, "type mismatch: comparing text with a number");
      // Both sides have the same type here: text compares by character codes, as in QBASIC.
      const x = a as number;
      const y = b as number;
      const r =
        op === "="
          ? x === y
          : op === "<>"
            ? x !== y
            : op === "<"
              ? x < y
              : op === ">"
                ? x > y
                : op === "<="
                  ? x <= y
                  : x >= y;
      return r ? -1 : 0;
    }
    if (typeof a === "string" || typeof b === "string") {
      if (op === "+" && typeof a === "string" && typeof b === "string") return a + b;
      this.fail(line, `type mismatch: ${op} needs numbers`);
    }
    const x0 = a;
    const y0 = b;
    switch (op) {
      case "+":
        return x0 + y0;
      case "-":
        return x0 - y0;
      case "*":
        return x0 * y0;
      case "/":
        if (y0 === 0) this.fail(line, "division by zero");
        return x0 / y0;
      case "^":
        return x0 ** y0;
      case "\\":
      case "MOD": {
        const x = cint(x0);
        const y = cint(y0);
        if (y === 0) this.fail(line, "division by zero");
        return op === "\\" ? Math.trunc(x / y) : x - Math.trunc(x / y) * y;
      }
      case "AND":
        return cint(x0) & cint(y0);
      case "OR":
        return cint(x0) | cint(y0);
      case "XOR":
        return cint(x0) ^ cint(y0);
    }
    this.fail(line, `unknown operator ${op}`);
  }

  private builtin(name: string, args: Val[], line: number): Val {
    const n = (i: number) => this.num(args[i] ?? 0, line);
    const s = (i: number) => this.str(args[i] ?? "", line);
    const need = (count: number[]) => {
      if (!count.includes(args.length)) this.fail(line, `${name} takes ${count.join(" or ")} argument(s)`);
    };
    switch (name) {
      case "LEN":
        need([1]);
        return s(0).length;
      case "LEFT$":
        need([2]);
        return s(0).slice(0, Math.max(0, cint(n(1))));
      case "RIGHT$": {
        need([2]);
        const k = Math.max(0, cint(n(1)));
        return k === 0 ? "" : s(0).slice(-k);
      }
      case "MID$": {
        need([2, 3]);
        const start = cint(n(1));
        if (start < 1) this.fail(line, "MID$ starts at position 1 or later");
        return args.length === 3 ? s(0).substr(start - 1, Math.max(0, cint(n(2)))) : s(0).slice(start - 1);
      }
      case "UCASE$":
        return s(0).toUpperCase();
      case "LCASE$":
        return s(0).toLowerCase();
      case "LTRIM$":
        return s(0).replace(/^ +/, "");
      case "RTRIM$":
        return s(0).replace(/ +$/, "");
      case "STR$": {
        const v = n(0);
        return (v < 0 ? "" : " ") + formatNumber(v, Number.isInteger(v) && Math.abs(v) < 1e7 ? "l" : "s");
      }
      case "VAL": {
        const m = /^\s*[+-]?(\d+\.?\d*|\.\d+)(E[+-]?\d+)?/i.exec(s(0));
        return m ? Number(m[0]) : 0;
      }
      case "ASC":
        if (!s(0).length) this.fail(line, "ASC of empty text");
        return s(0).charCodeAt(0);
      case "CHR$":
        return String.fromCharCode(cint(n(0)));
      case "INT":
        return Math.floor(n(0));
      case "FIX":
        return Math.trunc(n(0));
      case "CINT":
        return cint(n(0));
      case "ABS":
        return Math.abs(n(0));
      case "SGN":
        return Math.sign(n(0));
      case "SQR":
        if (n(0) < 0) this.fail(line, "SQR of a negative number");
        return Math.sqrt(n(0));
      case "INSTR": {
        need([2, 3]);
        if (args.length === 3) {
          const i = s(1).indexOf(s(2), cint(n(0)) - 1);
          return i + 1;
        }
        return s(0).indexOf(s(1)) + 1;
      }
      case "SPACE$":
        return " ".repeat(Math.max(0, cint(n(0))));
      case "STRING$":
        return (typeof args[1] === "string" ? (s(1)[0] ?? "") : String.fromCharCode(cint(n(1)))).repeat(
          Math.max(0, cint(n(0))),
        );
      case "EOF": {
        const h = this.handle(n(0), line);
        if (h.mode !== "INPUT") this.fail(line, "EOF needs a file opened FOR INPUT");
        return h.pos >= (this.files.get(h.name) ?? "").length ? -1 : 0;
      }
    }
    this.fail(line, `unknown function ${name}`);
  }

  private handle(n: number, line: number): Handle {
    const h = this.handles.get(cint(n));
    if (!h) this.fail(line, `file #${n} is not open`);
    return h;
  }

  private write(text: string, file?: Handle): void {
    if (file) {
      this.files.set(file.name, (this.files.get(file.name) ?? "") + text);
      const nl = text.lastIndexOf("\n");
      file.col = nl >= 0 ? text.length - nl - 1 : file.col + text.length;
      return;
    }
    // The QBASIC screen is 80 columns wide and wraps longer lines; a listing must stay within it.
    const parts = text.split("\n");
    const widths = parts.map((part, k) => (k === 0 ? this.col + part.length : part.length));
    if (Math.max(...widths) > 80)
      throw new QbasicError("a printed line is wider than the 80-column QBASIC screen");
    this.out += text;
    const nl = text.lastIndexOf("\n");
    this.col = nl >= 0 ? text.length - nl - 1 : this.col + text.length;
  }

  private readLine(line: number): string {
    const l = this.input.shift();
    if (l === undefined) this.fail(line, "the program waits for input the output block does not give (⟨ ⟩)");
    this.col = 0;
    return l;
  }

  /** The next field of a file for INPUT #: quoted text, or text up to a comma or line end. */
  private field(h: Handle, numeric: boolean, line: number): string {
    const text = this.files.get(h.name) ?? "";
    while (h.pos < text.length && (text[h.pos] === " " || text[h.pos] === "\n")) h.pos++;
    if (h.pos >= text.length) this.fail(line, `input past end of file ${h.name}`);
    let value: string;
    if (text[h.pos] === '"') {
      const end = text.indexOf('"', h.pos + 1);
      value = text.slice(h.pos + 1, end < 0 ? text.length : end);
      h.pos = end < 0 ? text.length : end + 1;
    } else {
      const stop = numeric ? /[,\n ]/ : /[,\n]/;
      let end = h.pos;
      while (end < text.length && !stop.test(text[end] ?? "")) end++;
      value = text.slice(h.pos, end).trim();
      h.pos = end;
    }
    while (h.pos < text.length && text[h.pos] === " ") h.pos++;
    if (text[h.pos] === "," || text[h.pos] === "\n") h.pos++;
    return value;
  }

  private assignInput(ref: Ref, name: string, raw: string, line: number): void {
    if (this.typeOf(name) === "$") ref.set(raw);
    else {
      const t = raw.trim();
      if (t === "") ref.set(0);
      else if (!/^[+-]?(\d+\.?\d*|\.\d+)(E[+-]?\d+)?$/i.test(t))
        this.fail(line, `"${raw}" is not a number (Redo from start)`);
      else ref.set(Number(t));
    }
  }

  private printValue(v: Val, e: Expr): string {
    if (typeof v === "string") return v;
    const t = this.typeOfExpr(e);
    return `${v < 0 ? "" : " "}${formatNumber(v, t === "$" ? "s" : t)} `;
  }

  run(body: Stmt[], scope: Scope): void {
    for (let i = 0; i < body.length; i++) {
      try {
        this.exec(body[i] as Stmt, scope);
      } catch (x) {
        // GOTO jumps to a label in this block or an enclosing one, as SEE programs use it.
        if (!(x instanceof Goto)) throw x;
        const at = body.findIndex((b) => b.k === "label" && b.name === x.name);
        if (at < 0) throw x;
        i = at;
        if (++this.steps > 2_000_000) throw new QbasicError("the program runs too long (an endless loop?)");
      }
    }
  }

  private exec(s: Stmt, scope: Scope): void {
    if (++this.steps > 2_000_000) this.fail(s.line, "the program runs too long (an endless loop?)");
    const line = s.line;
    switch (s.k) {
      case "end":
        throw new End();
      case "print": {
        const h = s.file ? this.handle(this.num(this.eval(s.file, scope, line), line), line) : undefined;
        let last: PrintItem | undefined;
        for (const item of s.items) {
          const col = h ? h.col : this.col;
          if ("sep" in item) {
            if (item.sep === ",") this.write(" ".repeat((Math.floor(col / 14) + 1) * 14 - col), h);
          } else if ("tab" in item) {
            const to = cint(this.num(this.eval(item.tab, scope, line), line)) - 1;
            if (col > to) this.write(`\n${" ".repeat(Math.max(0, to))}`, h);
            else this.write(" ".repeat(to - col), h);
          } else if ("spc" in item) {
            this.write(" ".repeat(Math.max(0, cint(this.num(this.eval(item.spc, scope, line), line)))), h);
          } else {
            this.write(this.printValue(this.eval(item.e, scope, line), item.e), h);
          }
          last = item;
        }
        if (!(last && "sep" in last)) this.write("\n", h);
        return;
      }
      case "write": {
        const h = s.file ? this.handle(this.num(this.eval(s.file, scope, line), line), line) : undefined;
        const parts = s.items.map((e) => {
          const v = this.eval(e, scope, line);
          if (typeof v === "string") return `"${v}"`;
          const t = this.typeOfExpr(e);
          return formatNumber(v, t === "$" ? "s" : t);
        });
        this.write(`${parts.join(",")}\n`, h);
        return;
      }
      case "input": {
        if (s.file) {
          const h = this.handle(this.num(this.eval(s.file, scope, line), line), line);
          if (h.mode !== "INPUT") this.fail(line, `file #${h.name} is not open FOR INPUT`);
          for (const t of s.targets)
            this.assignInput(
              this.targetRef(t, scope, line),
              t.name,
              this.field(h, this.typeOf(t.name) !== "$", line),
              line,
            );
          return;
        }
        this.write(`${s.prompt ?? ""}${s.question ? "? " : ""}`);
        const raw = this.readLine(line);
        const parts =
          s.targets.length === 1 && this.typeOf(s.targets[0]?.name ?? "") === "$" ? [raw] : raw.split(",");
        if (parts.length !== s.targets.length)
          this.fail(
            line,
            `INPUT wants ${s.targets.length} value(s) but the typed line gives ${parts.length} (Redo from start)`,
          );
        s.targets.forEach((t, i) => {
          const part = parts[i] ?? "";
          const v = this.typeOf(t.name) === "$" ? part.trim().replace(/^"(.*)"$/, "$1") : part;
          this.assignInput(this.targetRef(t, scope, line), t.name, v, line);
        });
        return;
      }
      case "lineinput": {
        const ref = this.targetRef(s.target, scope, line);
        if (s.file) {
          const h = this.handle(this.num(this.eval(s.file, scope, line), line), line);
          const text = this.files.get(h.name) ?? "";
          if (h.pos >= text.length) this.fail(line, `input past end of file ${h.name}`);
          const end = text.indexOf("\n", h.pos);
          ref.set(text.slice(h.pos, end < 0 ? text.length : end));
          h.pos = end < 0 ? text.length : end + 1;
          return;
        }
        this.write(s.prompt ?? "");
        ref.set(this.readLine(line));
        return;
      }
      case "let":
        this.targetRef(s.target, scope, line).set(this.eval(s.e, scope, line));
        return;
      case "if": {
        for (const b of s.branches) {
          if (this.num(this.eval(b.cond, scope, line), line) !== 0) {
            this.run(b.body, scope);
            return;
          }
        }
        this.run(s.other, scope);
        return;
      }
      case "for": {
        const v = this.ref(scope, s.v, line);
        v.set(this.eval(s.from, scope, line));
        const to = this.num(this.eval(s.to, scope, line), line);
        const step = s.step ? this.num(this.eval(s.step, scope, line), line) : 1;
        try {
          for (;;) {
            const i = this.num(v.get(), line);
            if (step >= 0 ? i > to : i < to) break;
            this.run(s.body, scope);
            v.set(this.num(v.get(), line) + step);
            if (++this.steps > 2_000_000) this.fail(line, "the program runs too long (an endless loop?)");
          }
        } catch (x) {
          if (!(x instanceof Exit && x.what === "FOR")) throw x;
        }
        return;
      }
      case "while":
        while (this.num(this.eval(s.cond, scope, line), line) !== 0) {
          this.run(s.body, scope);
          if (++this.steps > 2_000_000) this.fail(line, "the program runs too long (an endless loop?)");
        }
        return;
      case "do": {
        const holds = (c?: { until: boolean; cond: Expr }) =>
          !c || (this.num(this.eval(c.cond, scope, line), line) !== 0) !== c.until;
        try {
          while (holds(s.pre)) {
            this.run(s.body, scope);
            if (!holds(s.post)) break;
            if (++this.steps > 2_000_000) this.fail(line, "the program runs too long (an endless loop?)");
          }
        } catch (x) {
          if (!(x instanceof Exit && x.what === "DO")) throw x;
        }
        return;
      }
      case "select": {
        const v = this.eval(s.e, scope, line);
        for (const c of s.cases) {
          const hit =
            c.tests === "else" ||
            c.tests.some((t) => {
              if ("is" in t) return this.binary(t.is, v, this.eval(t.e, scope, line), line) !== 0;
              if ("from" in t)
                return (
                  this.binary(">=", v, this.eval(t.from, scope, line), line) !== 0 &&
                  this.binary("<=", v, this.eval(t.to, scope, line), line) !== 0
                );
              return this.binary("=", v, this.eval(t.e, scope, line), line) !== 0;
            });
          if (hit) {
            this.run(c.body, scope);
            return;
          }
        }
        return;
      }
      case "call": {
        const p = this.procs.get(s.name);
        if (!p || p.fn) this.fail(line, `no SUB named ${s.name}`);
        this.call(p, s.args, scope, line);
        return;
      }
      case "exit":
        throw new Exit(s.what);
      case "dim":
        for (const item of s.items) {
          if (s.shared) {
            this.global.shared.add(item.name);
          }
          if (item.dims) {
            const bounds = item.dims.map(
              ([lo, hi]) =>
                [
                  lo ? cint(this.num(this.eval(lo, scope, line), line)) : 0,
                  cint(this.num(this.eval(hi, scope, line), line)),
                ] as [number, number],
            );
            const home = s.shared ? this.global : scope;
            home.arrays.set(item.name, { bounds, data: new Map(), type: this.typeOf(item.name) });
          }
        }
        return;
      case "shared":
        for (const n of s.names) scope.shared.add(n);
        return;
      case "const":
        for (const item of s.items) this.consts.set(item.name, this.eval(item.e, scope, line));
        return;
      case "swap": {
        const a = this.targetRef(s.a, scope, line);
        const b = this.targetRef(s.b, scope, line);
        const t = a.get();
        a.set(b.get());
        b.set(t);
        return;
      }
      case "open": {
        const name = this.str(this.eval(s.file, scope, line), line).toUpperCase();
        let mode: string;
        if (typeof s.mode === "string") mode = s.mode;
        else {
          const m = this.str(this.eval(s.mode, scope, line), line).toUpperCase();
          mode =
            m === "O"
              ? "OUTPUT"
              : m === "I"
                ? "INPUT"
                : m === "A"
                  ? "APPEND"
                  : this.fail(line, `unknown file mode ${m}`);
        }
        const num = cint(this.num(this.eval(s.num, scope, line), line));
        if (this.handles.has(num)) this.fail(line, `file #${num} is already open`);
        if (mode === "INPUT" && !this.files.has(name)) this.fail(line, `file not found: ${name}`);
        if (mode === "OUTPUT") this.files.set(name, "");
        if (mode === "APPEND" && !this.files.has(name)) this.files.set(name, "");
        this.handles.set(num, { name, mode: mode as Handle["mode"], pos: 0, col: 0 });
        return;
      }
      case "close":
        if (!s.nums.length) this.handles.clear();
        for (const e of s.nums) this.handles.delete(cint(this.num(this.eval(e, scope, line), line)));
        return;
      case "read":
        for (const t of s.targets) {
          const item = this.data[this.dataAt++];
          if (!item) this.fail(line, "out of DATA: READ has no more items to read");
          if (this.typeOf(t.name) === "$") this.targetRef(t, scope, line).set(item.text);
          else this.assignInput(this.targetRef(t, scope, line), t.name, item.quoted ? "x" : item.text, line);
        }
        return;
      case "restore":
        this.dataAt = 0;
        return;
      case "label":
        return;
      case "goto":
        throw new Goto(s.name);
      case "kill": {
        const name = this.str(this.eval(s.file, scope, line), line).toUpperCase();
        if (!this.files.delete(name)) this.fail(line, `file not found: ${name}`);
        return;
      }
      case "name": {
        const from = this.str(this.eval(s.from, scope, line), line).toUpperCase();
        const to = this.str(this.eval(s.to, scope, line), line).toUpperCase();
        const text = this.files.get(from);
        if (text === undefined) this.fail(line, `file not found: ${from}`);
        this.files.delete(from);
        this.files.set(to, text);
        return;
      }
    }
  }

  call(p: Proc, args: Expr[], caller: Scope, line: number): Val {
    if (args.length !== p.params.length)
      this.fail(line, `${p.name} takes ${p.params.length} argument(s), not ${args.length}`);
    const local = new Scope(false);
    p.params.forEach((param, i) => {
      const a = args[i] as Expr;
      if (param.array) {
        if (a.k !== "arr") this.fail(line, `${p.name} needs an array here: write ${param.name}()`);
        local.arrays.set(
          param.name,
          this.array(caller, a.name, line, this.array(caller, a.name, line).bounds.length),
        );
      } else if (a.k === "var" && !this.consts.has(a.name) && !this.procs.get(a.name)?.fn) {
        // A plain variable is passed by reference: the SUB can change it.
        const r = this.ref(caller, a.name, line);
        if (this.typeOf(a.name) !== this.typeOf(param.name))
          this.fail(line, `parameter type mismatch: ${a.name} passed as ${param.name}`);
        local.vars.set(param.name, r);
      } else if (a.k === "idx" && !this.procs.has(a.name) && !(a.name in BUILTIN_TYPES)) {
        local.vars.set(param.name, this.element(caller, a.name, a.args, line));
      } else {
        // An expression (or a variable in brackets) is passed by value.
        const r = this.ref(local, param.name, line);
        r.set(this.eval(a, caller, line));
      }
    });
    if (p.fn) this.ref(local, p.name, line);
    try {
      this.run(p.body, local);
    } catch (x) {
      if (x instanceof Goto) throw new QbasicError(`GOTO ${x.name}: there is no such label in ${p.name}`);
      if (!(x instanceof Exit && (x.what === "SUB" || x.what === "FUNCTION"))) throw x;
    }
    return p.fn ? (local.vars.get(p.name)?.get() ?? 0) : 0;
  }
}

/** Parses a program, throwing QbasicError for anything it cannot run. */
export function parseQbasic(source: string): {
  main: Stmt[];
  procs: Map<string, Proc>;
  types: Map<string, Type>;
  data: { text: string; quoted: boolean }[];
} {
  const parser = new Parser(lex(source));
  const main = parser.program();
  return { main, procs: parser.procs, types: parser.types, data: parser.data };
}

/** Runs a program with the typed input and the files it may read. */
export function runQbasic(source: string, stdin = "", files: Map<string, string> = new Map()): QbasicRun {
  const { main, procs, types, data } = parseQbasic(source);
  const disk = new Map([...files].map(([k, v]) => [k.toUpperCase(), v.endsWith("\n") || !v ? v : `${v}\n`]));
  const m = new Machine(procs, types, stdin, disk);
  m.data = data;
  try {
    m.run(main, m.global);
  } catch (x) {
    if (x instanceof Goto) throw new QbasicError(`GOTO ${x.name}: there is no such label here`);
    if (!(x instanceof End)) throw x;
  }
  return { stdout: m.out, files: m.files };
}
