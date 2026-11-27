import { describe, expect, it } from "vitest";
import { CsvError, csvRecords, parseCsv, toCsv } from "./csv.js";

describe("CSV", () => {
  it("parses quotes, escaped quotes, newlines in cells, CRLF and a BOM", () => {
    const text = '﻿a,b\r\n"x, y","say ""hi"""\r\n"two\nlines",३\r\n';
    expect(parseCsv(text)).toEqual([
      ["a", "b"],
      ["x, y", 'say "hi"'],
      ["two\nlines", "३"],
    ]);
  });

  it("reports an unclosed quote with its line", () => {
    expect(() => parseCsv('a\n"open')).toThrow(CsvError);
    try {
      parseCsv('a\n"open');
    } catch (e) {
      expect((e as CsvError).line).toBe(2);
    }
  });

  it("builds records with normalised headers, spreadsheet row numbers and no blank rows", () => {
    const { headers, records } = csvRecords("Type, Question (NE)\nmcq,प्रश्न\n,\nsaq,दोस्रो");
    expect(headers).toEqual(["type", "question_ne"]);
    expect(records).toEqual([
      { row: 2, values: { type: "mcq", question_ne: "प्रश्न" } },
      { row: 4, values: { type: "saq", question_ne: "दोस्रो" } },
    ]);
  });

  it("writes CSV that round-trips and neutralises spreadsheet formulas", () => {
    const csv = toCsv([
      ["name", "note"],
      ['=HYPERLINK("x")', "a,b"],
      ["-5", 3],
      [" =cmd()", "|calc"],
    ]);
    expect(csv.startsWith("﻿")).toBe(true);
    expect(parseCsv(csv)).toEqual([
      ["name", "note"],
      ['\'=HYPERLINK("x")', "a,b"],
      ["'-5", "3"],
      ["' =cmd()", "'|calc"],
    ]);
  });
});
