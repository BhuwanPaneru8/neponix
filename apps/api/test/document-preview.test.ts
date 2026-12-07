import { PDFDocument, StandardFonts } from "pdf-lib";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import {
  extractSearchableText,
  looksScrambled,
  READING_VERSION,
  readDocument,
} from "../src/modules/media/document-preview.js";

/** A real one-page PDF with a heading and a line of text, in a font the PDF doesn't embed. */
async function notesPdf(lines: string[]): Promise<Buffer> {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const page = doc.addPage([595, 842]);
  lines.forEach((line, i) => {
    page.drawText(line, { x: 50, y: 780 - i * 24, size: 14, font });
  });
  return Buffer.from(await doc.save());
}

describe("reading a PDF's first page and text (D-086)", () => {
  it("draws the first page as WebP previews and reads its text", async () => {
    const { reading, previews } = await readDocument(
      await notesPdf(["Hydrostatics: complete notes", "Pascal's law of liquid pressure"]),
    );
    expect(reading.version).toBe(READING_VERSION);
    expect(reading.preview).toEqual({ width: 640, height: 906, widths: [320, 640] });
    expect(reading.text).toBe("Hydrostatics: complete notes Pascal's law of liquid pressure");
    expect([...previews.keys()]).toEqual([320, 640]);
    const small = await sharp(previews.get(320)).metadata();
    expect(small).toMatchObject({ format: "webp", width: 320, height: 453 });
    // White paper with dark text: not transparent, not blank.
    const stats = await sharp(previews.get(640)).stats();
    expect(stats.isOpaque).toBe(true);
    expect(stats.channels[0]?.min).toBeLessThan(100);
    expect(stats.channels[0]?.max).toBe(255);
  });

  it("never throws for a file it can't read, and gives no preview", async () => {
    const { reading, previews } = await readDocument(Buffer.from("%PDF-1.7\nnot really a pdf"));
    expect(reading).toEqual({ version: READING_VERSION, preview: null, text: "" });
    expect(previews.size).toBe(0);
  });

  it("stops at its time limit", async () => {
    const started = Date.now();
    const { reading } = await readDocument(await notesPdf(["Slow file"]), { timeoutMs: 1 });
    expect(Date.now() - started).toBeLessThan(5000);
    expect(reading.version).toBe(READING_VERSION);
  });

  it("drops the scrambled text of old Nepali fonts such as Preeti, and keeps real text", () => {
    // "विषय कोड: ००२१ ... नमुना प्रश्नपत्र अनिवार्य नेपाली" typed in Preeti, as pdf.js reads it.
    expect(
      looksScrambled(
        "ljifo sf]8 M ))@! NEB - XII gd'gf k|Zgkq clgjfo{ g]kfnL ljBfyL{x¿n] ;s];Dd cfˆg} zAbdf pQ/ lbg'kg]{ 5",
      ),
    ).toBe(true);
    expect(
      looksScrambled(
        "Rotational Dynamics Rigid body: Rigid body is defined as the solid body in which particles are compactly arranged",
      ),
    ).toBe(false);
    expect(looksScrambled("समूह र भेन चित्र: सूत्रहरू, उदाहरण र अभ्यास, कक्षा १० अनिवार्य गणित")).toBe(false);
    expect(
      looksScrambled("Find n(A ∪ B) when n(A) = 20, n(B) = 15 and n(A ∩ B) = 5 in the set {1, 2, 3}"),
    ).toBe(false);
  });

  it("converts Preeti text to searchable Unicode Devanagari and drops non-Preeti noise", () => {
    const preeti =
      "ljifo sf]8 M ))@! NEB - XII gd'gf k|Zgkq clgjfo{ g]kfnL ljBfyL{x¿n] ;s];Dd cfˆg} zAbdf pQ/ lbg'kg]{ 5";
    const converted = extractSearchableText(preeti);
    expect(converted).toContain("अनिवार्य नेपाली");
    expect(converted).toContain("नमुना प्रश्नपत्र");
    expect(extractSearchableText("समूह र भेन चित्र")).toBe("समूह र भेन चित्र");
    // Unmapped non-Preeti noise with lots of symbols stays empty rather than polluting search.
    expect(extractSearchableText("2m2m] 4m4m{ 2m2m} 4m4m\\ 2m2m; 4m4m| 2m2m] 4m4m{")).toBe("");
  });

  it("drops NUL and other control characters, which Postgres cannot store in JSON (D-128)", () => {
    // pdf.js returns "\u0000" for some glyphs in Neponix's own Nepali kits; the asset insert then
    // failed with 22P05 "\u0000 cannot be converted to text" and the PDF could not be uploaded.
    const raw = "सामान्य लेखा \u0000 GAAP\u0000s and\u0007 the\u001f journal\tline\nnext";
    const text = extractSearchableText(raw);
    // biome-ignore lint/suspicious/noControlCharactersInRegex: checking that control characters are gone
    expect(text).not.toMatch(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/);
    expect(text).toBe("सामान्य लेखा  GAAPs and the journal\tline\nnext");
    expect(JSON.parse(JSON.stringify({ text }))).toEqual({ text });
  });
});
