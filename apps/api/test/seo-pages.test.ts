import { describe, expect, it } from "vitest";
import { clip, localizedHtml } from "../src/modules/seo/html.js";
import { injectPage, type RenderedPage } from "../src/modules/seo/pages.js";

const SHELL = `<html><head>
    <meta name="description" content="Site" />
    <title>Neponix · SEE तयारी</title>
    <link rel="canonical" href="https://neponix.example/" />
    <meta property="og:title" content="Neponix" />
    <meta property="og:url" content="https://neponix.example/" />
  </head><body><div id="root"></div></body></html>`;

const page = (over: Partial<RenderedPage>): RenderedPage => ({
  status: 200,
  title: null,
  description: null,
  path: "/",
  noindex: false,
  jsonLd: [],
  body: "",
  ...over,
});

describe("rendered pages (D-084)", () => {
  it("fills in the title, description, canonical address, structured data and body", () => {
    const html = injectPage(
      SHELL,
      page({
        title: "Sets & subsets",
        description: 'Union "and" intersection',
        path: "/chapters/abc",
        jsonLd: [{ "@type": "Thing", name: "</script><script>alert(1)</script>" }],
        body: "<main>Read me</main>",
      }),
      "https://neponix.example/",
    );
    expect(html).toContain("<title>Sets &amp; subsets · Neponix</title>");
    expect(html).toContain('<meta name="description" content="Union &quot;and&quot; intersection" />');
    expect(html).toContain('<meta property="og:description" content="Union &quot;and&quot; intersection" />');
    expect(html).toContain('<link rel="canonical" href="https://neponix.example/chapters/abc" />');
    expect(html).toContain('<meta property="og:url" content="https://neponix.example/chapters/abc" />');
    expect(html).toContain('<div id="root"><main>Read me</main></div>');
    // Structured data can never close its own script tag.
    expect(html).not.toContain("</script><script>alert(1)");
    expect(html).toContain("\\u003c/script>");
  });

  it("keeps text with $ signs exactly as written", () => {
    const html = injectPage(
      SHELL,
      page({ title: "Cost $& $1", body: "<p>Rs $' and $$</p>" }),
      "https://x.example",
    );
    expect(html).toContain("<title>Cost $&amp; $1 · Neponix</title>");
    expect(html).toContain("<p>Rs $' and $$</p>");
  });

  it("marks pages without an address as not for search, and drops the home page's canonical", () => {
    const html = injectPage(SHELL, page({ path: null, noindex: true }), "https://x.example");
    expect(html).toContain('<meta name="robots" content="noindex, follow" />');
    expect(html).not.toContain("canonical");
  });

  it("writes lesson content as escaped HTML with both languages and native maths", () => {
    const html = localizedHtml({
      ne: [{ type: "heading", level: 2, text: "समूह" }],
      en: [
        {
          type: "paragraph",
          inlines: [
            { t: "text", v: "<b>A</b> ", marks: ["bold"] },
            { t: "math", v: "A \\cup B" },
          ],
        },
        { type: "list", ordered: false, items: [[{ t: "text", v: "one" }]] },
      ],
    });
    expect(html).toContain('<section lang="ne"><h3>समूह</h3></section>');
    expect(html).toContain("<strong>&lt;b&gt;A&lt;/b&gt; </strong>");
    expect(html).toContain("<math");
    expect(html).toContain("<ul><li>one</li></ul>");
  });

  it("shortens descriptions at a word", () => {
    expect(clip("short")).toBe("short");
    const long = clip("word ".repeat(60), 40);
    expect(long.length).toBeLessThanOrEqual(40);
    expect(long.endsWith("word…")).toBe(true);
  });
});
