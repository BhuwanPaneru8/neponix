import { describe, expect, it } from "vitest";
import { formatNumber, QbasicError, runQbasic } from "./qbasic.js";

const run = (src: string, stdin = "") => runQbasic(src, stdin).stdout;

describe("QBASIC interpreter (D-115)", () => {
  it("prints numbers as QBASIC does: sign space, trailing space, no leading zero", () => {
    expect(run('PRINT 5; -3\nPRINT "A ="; 2.5\nPRINT 1 / 2\nPRINT 22 / 7\nPRINT 10 / 4')).toBe(
      " 5 -3 \nA = 2.5 \n .5 \n 3.142857 \n 2.5 \n",
    );
    expect(formatNumber(1 / 3)).toBe(".3333333");
    expect(formatNumber(2 / 3)).toBe(".6666667");
    expect(formatNumber(-0.25)).toBe("-.25");
    expect(() => formatNumber(123456789)).toThrow(QbasicError);
  });

  it("joins with ; and moves to 14-column zones with ,", () => {
    expect(run('PRINT "A"; "B"\nPRINT "A", "B"\nPRINT "X";\nPRINT "Y"')).toBe("AB\nA             B\nXY\n");
    expect(run('PRINT "AB"; TAB(6); "C"; SPC(2); "D"')).toBe("AB   C  D\n");
  });

  it("reads typed input with the ? prompt", () => {
    expect(run('INPUT "Enter a number"; N\nPRINT N * 2', "21\n")).toBe("Enter a number?  42 \n");
    expect(run('INPUT "Name: ", N$\nPRINT "Hi "; N$', "Sita\n")).toBe("Name: Hi Sita\n");
    expect(run("INPUT A, B\nPRINT A + B", "3, 4\n")).toBe("?  7 \n");
  });

  it("runs loops and keeps the FOR variable one step past the end", () => {
    expect(run("FOR I = 1 TO 5 STEP 2\nPRINT I;\nNEXT I\nPRINT\nPRINT I")).toBe(" 1  3  5 \n 7 \n");
    expect(run("N = 1\nWHILE N <= 100\nN = N * 3\nWEND\nPRINT N")).toBe(" 243 \n");
    expect(run("C = 0\nDO\nC = C + 1\nLOOP UNTIL C = 4\nPRINT C")).toBe(" 4 \n");
    expect(run("FOR I = 10 TO 1 STEP -3: PRINT I;: NEXT")).toBe(" 10  7  4  1 ");
  });

  it("handles IF, ELSEIF and SELECT CASE", () => {
    const grade = `INPUT M
IF M >= 80 THEN
  PRINT "Distinction"
ELSEIF M >= 40 THEN
  PRINT "Pass"
ELSE
  PRINT "Fail"
END IF`;
    expect(run(grade, "65\n")).toBe("? Pass\n");
    const sel = `FOR N = 1 TO 4
SELECT CASE N
CASE 1, 2: PRINT "low";
CASE 3 TO 3: PRINT "mid";
CASE IS > 3: PRINT "high"
END SELECT
NEXT`;
    expect(run(sel)).toBe("lowlowmidhigh\n");
    expect(run('A = 7: IF A MOD 2 = 0 THEN PRINT "Even" ELSE PRINT "Odd"')).toBe("Odd\n");
  });

  it("has the string and maths functions", () => {
    const src = `S$ = "NEPAL"
FOR I = LEN(S$) TO 1 STEP -1
R$ = R$ + MID$(S$, I, 1)
NEXT I
PRINT R$; LEFT$(S$, 2); RIGHT$(S$, 3); LCASE$("AB")
PRINT ASC("A"); CHR$(66); VAL("12abc"); STR$(7); INT(-3.5); FIX(-3.5); SQR(49); 17 MOD 5; 17 \\ 5`;
    expect(run(src)).toBe("LAPENNEPALab\n 65 B 12  7-4 -3  7  2  3 \n");
  });

  it("passes variables to a SUB by reference and expressions by value", () => {
    const src = `DECLARE SUB Twice (X)
A = 5: B = 5
CALL Twice(A)
CALL Twice((B))
PRINT A; B
SUB Twice (X)
X = X * 2
END SUB`;
    expect(run(src)).toBe(" 10  5 \n");
  });

  it("returns values from a FUNCTION and keeps SUB variables local unless SHARED", () => {
    const src = `DECLARE FUNCTION Fact (N)
DIM SHARED T
T = 1: K = 9
PRINT Fact(5); T; K
FUNCTION Fact (N)
F = 1
FOR K = 1 TO N
F = F * K
NEXT K
T = T + 1
Fact = F
END FUNCTION`;
    expect(run(src)).toBe(" 120  2  9 \n");
  });

  it("works with arrays, including passing a whole array", () => {
    const src = `DECLARE FUNCTION Total (A())
DIM M(1 TO 4)
FOR I = 1 TO 4: M(I) = I * I: NEXT I
PRINT Total(M())
FUNCTION Total (A())
FOR I = 1 TO 4: S = S + A(I): NEXT I
Total = S
END FUNCTION`;
    expect(run(src)).toBe(" 30 \n");
    expect(() => run("DIM A(3)\nA(4) = 1")).toThrow(/subscript out of range/);
  });

  it("writes, appends and reads sequential files", () => {
    const src = `OPEN "MARKS.DAT" FOR OUTPUT AS #1
WRITE #1, "Ram", 45
WRITE #1, "Sita", 78
CLOSE #1
OPEN "MARKS.DAT" FOR APPEND AS #1
WRITE #1, "Hari", 60
CLOSE #1
OPEN "MARKS.DAT" FOR INPUT AS #1
DO WHILE NOT EOF(1)
INPUT #1, N$, M
IF M >= 50 THEN PRINT N$, M
LOOP
CLOSE #1`;
    const r = runQbasic(src);
    expect(r.files.get("MARKS.DAT")).toBe('"Ram",45\n"Sita",78\n"Hari",60\n');
    expect(r.stdout).toBe("Sita           78 \nHari           60 \n");
  });

  it("reads a file the note shows, and LINE INPUT # reads whole lines", () => {
    const r = runQbasic(
      'OPEN "A.TXT" FOR INPUT AS #2\nLINE INPUT #2, L$\nPRINT UCASE$(L$)\nCLOSE',
      "",
      new Map([["a.txt", "hello world"]]),
    );
    expect(r.stdout).toBe("HELLO WORLD\n");
  });

  it("reads DATA items in order, keeping the case of text", () => {
    expect(run('READ A$, N\nPRINT A$; N * 2\nRESTORE\nREAD B$\nPRINT B$\nDATA "Ram", 21, Sita')).toBe(
      "Ram 42 \nRam\n",
    );
    expect(() => run("READ A, B\nDATA 1")).toThrow(/out of DATA/);
  });

  it("follows GOTO to a label in the same or an enclosing block", () => {
    const src = `N = 87
DO
B = N MOD 6 + 3
IF B MOD 4 = 0 THEN GOTO AA
PRINT B;
AA:
N = N - 10
LOOP WHILE N >= 50`;
    expect(run(src)).toBe(" 6  6 ");
    expect(() => run("GOTO NOWHERE")).toThrow(/no such label/);
  });

  it("refuses a printed line wider than the 80-column screen", () => {
    expect(() => run('PRINT "a", "b", "c", "d", "e", "f", "g"')).toThrow(/80-column/);
    expect(run('PRINT "a", "b", "c", "d", "e"')).toContain("e");
  });

  it("refuses what it cannot check, and reports mistakes with the line", () => {
    expect(() => run("RANDOMIZE TIMER")).toThrow(QbasicError);
    expect(() => run('A = "x"')).toThrow(/line 1: type mismatch/);
    expect(() => run("FOR I = 1 TO 3\nPRINT I")).toThrow(/missing NEXT/);
    expect(() => run("INPUT A")).toThrow(/waits for input/);
    expect(() => run("A% = 40000")).toThrow(/overflow/);
  });
});
