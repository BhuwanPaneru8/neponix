/**
 * CSV (RFC 4180) reading and writing. Spreadsheets (Excel, Google Sheets, LibreOffice) all save
 * and open CSV, so it is the exchange format for bulk import (C-11) and exports (C-08).
 */

export class CsvError extends Error {
  constructor(
    message: string,
    readonly line: number,
  ) {
    super(message);
    this.name = "CsvError";
  }
}

/** Parses CSV text into rows of cells. Handles quotes, escaped quotes, CRLF and a UTF-8 BOM. */
export function parseCsv(text: string): string[][] {
  const input = text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  let line = 1;
  let quoteLine = 1;

  for (let i = 0; i < input.length; i++) {
    const ch = input.charAt(i);
    if (quoted) {
      if (ch === '"') {
        if (input.charAt(i + 1) === '"') {
          cell += '"';
          i += 1;
        } else {
          quoted = false;
        }
      } else {
        if (ch === "\n") line += 1;
        cell += ch;
      }
      continue;
    }
    if (ch === '"' && cell === "") {
      quoted = true;
      quoteLine = line;
    } else if (ch === ",") {
      row.push(cell);
      cell = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && input.charAt(i + 1) === "\n") i += 1;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
      line += 1;
    } else {
      cell += ch;
    }
  }
  if (quoted) throw new CsvError(`A quoted cell starting on line ${quoteLine} is never closed`, quoteLine);
  if (cell !== "" || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

export interface CsvRecord {
  /** Row number as a spreadsheet shows it (the header is row 1). */
  row: number;
  values: Record<string, string>;
}

/** Turns CSV rows into records keyed by normalised header names; blank rows are skipped. */
export function csvRecords(text: string): { headers: string[]; records: CsvRecord[] } {
  const [head, ...rest] = parseCsv(text);
  const headers = (head ?? []).map(normaliseHeader);
  const records: CsvRecord[] = [];
  rest.forEach((cells, i) => {
    if (cells.every((c) => c.trim() === "")) return;
    const values: Record<string, string> = {};
    headers.forEach((h, j) => {
      if (h) values[h] = (cells[j] ?? "").trim();
    });
    records.push({ row: i + 2, values });
  });
  return { headers, records };
}

/** "Question (NE)" → "question_ne"; lets people retitle columns slightly without breaking import. */
export const normaliseHeader = (header: string): string =>
  header
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");

/**
 * Cells starting with these characters are run as formulas by spreadsheets ("CSV injection").
 * Exports prefix them with an apostrophe so they always open as text.
 */
const FORMULA_START = /^[=+\-@\t\r\n|]/;

function isFormulaCell(text: string): boolean {
  let i = 0;
  while (i < text.length && text.charCodeAt(i) <= 32) i += 1;
  return FORMULA_START.test(text.slice(i));
}

function escapeCell(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return "";
  let text = String(value);
  if (typeof value === "string" && isFormulaCell(text)) text = `'${text}`;
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

/** Writes rows as CSV with CRLF line endings and a BOM, so Excel opens Nepali text correctly. */
export function toCsv(rows: readonly (readonly (string | number | null | undefined)[])[]): string {
  return `﻿${rows.map((r) => r.map(escapeCell).join(",")).join("\r\n")}\r\n`;
}
