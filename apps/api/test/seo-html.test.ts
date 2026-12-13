import { describe, expect, it } from "vitest";
import { firstText, inlinesHtml } from "../src/modules/seo/html.js";
import { injectPage, type RenderedPage } from "../src/modules/seo/pages.js";

describe("search-engine HTML for lesson text (D-153)", () => {
  it("turns raw **bold** and {{term|gloss}} into formatting, never showing the markup", () => {
    const html = inlinesHtml([{ t: "text", v: "A {{Venn diagram|भेन-चित्र}} shows **sets**." }]);
    expect(html).toBe("A <strong>Venn diagram</strong> (भेन-चित्र) shows <strong>sets</strong>.");
  });

  it("keeps the markup out of page descriptions", () => {
    const text = firstText({
      en: [
        { type: "paragraph", inlines: [{ t: "text", v: "In a {{Venn Diagram|भेन-चित्र}}, **U** is all." }] },
      ],
    });
    expect(text).toBe("In a Venn Diagram (भेन-चित्र), U is all.");
  });
});

describe("page titles", () => {
  it("adds the site name once, never twice", () => {
    const shell = '<html><head><title>x</title></head><body><div id="root"></div></body></html>';
    const base: RenderedPage = {
      status: 200,
      title: null,
      description: null,
      path: "/about",
      noindex: false,
      jsonLd: [],
      body: "",
    };
    expect(injectPage(shell, { ...base, title: "About Neponix" }, "https://x.example")).toContain(
      "<title>About Neponix</title>",
    );
    expect(injectPage(shell, { ...base, title: "Sets" }, "https://x.example")).toContain(
      "<title>Sets · Neponix</title>",
    );
  });
});
