/**
 * Tells Bing (and Yandex, Seznam, Naver) about new or changed pages through IndexNow (D-137).
 * Google does not use IndexNow; it reads the sitemap, which updates itself.
 *
 *   npm run seo:indexnow -w apps/api -- [--since 2026-12-01] [--site https://neponix.com] [--dry-run]
 *
 * Reads the live sitemap, keeps the pages changed on or after `--since` (all pages without it), and
 * sends them in batches of 10,000. Needs INDEXNOW_KEY to match the key the live site serves at
 * /indexnow.txt.
 */

const BATCH = 10_000;

export function parseArgs(argv: readonly string[]) {
  const get = (name: string) => {
    const i = argv.indexOf(`--${name}`);
    return i >= 0 ? argv[i + 1] : undefined;
  };
  const since = get("since");
  if (since && !/^\d{4}-\d{2}-\d{2}$/.test(since)) throw new Error("--since must be YYYY-MM-DD");
  return {
    since,
    site: (get("site") ?? process.env.PUBLIC_SITE_URL ?? "https://neponix.com").replace(/\/+$/, ""),
    dryRun: argv.includes("--dry-run"),
  };
}

/** `<loc>` and optional `<lastmod>` pairs from a sitemap or sitemap index. */
export function readLocs(xml: string): { loc: string; lastmod?: string }[] {
  const out: { loc: string; lastmod?: string }[] = [];
  for (const m of xml.matchAll(/<(?:url|sitemap)>([\s\S]*?)<\/(?:url|sitemap)>/g)) {
    const body = m[1] ?? "";
    const loc = /<loc>([^<]+)<\/loc>/.exec(body)?.[1]?.replace(/&amp;/g, "&");
    const lastmod = /<lastmod>([^<]+)<\/lastmod>/.exec(body)?.[1];
    if (loc) out.push(lastmod ? { loc, lastmod } : { loc });
  }
  return out;
}

async function main() {
  const { since, site, dryRun } = parseArgs(process.argv.slice(2));
  const key = process.env.INDEXNOW_KEY;
  if (!key) throw new Error("Set INDEXNOW_KEY (the same key the site serves at /indexnow.txt).");
  const text = async (url: string) => {
    const res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
    if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
    return res.text();
  };
  const served = (await text(`${site}/indexnow.txt`)).trim();
  if (served !== key) throw new Error(`${site}/indexnow.txt does not serve this key.`);
  const files = readLocs(await text(`${site}/sitemap.xml`));
  const urls: string[] = [];
  for (const file of files) {
    for (const page of readLocs(await text(file.loc))) {
      if (!since || (page.lastmod && page.lastmod >= since)) urls.push(page.loc);
    }
  }
  console.log(`${urls.length} page(s) to send${since ? ` changed since ${since}` : ""}.`);
  if (dryRun || urls.length === 0) return;
  const host = new URL(site).host;
  for (let i = 0; i < urls.length; i += BATCH) {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host,
        key,
        keyLocation: `${site}/indexnow.txt`,
        urlList: urls.slice(i, i + BATCH),
      }),
    });
    console.log(`Batch ${i / BATCH + 1}: HTTP ${res.status}`);
    if (res.status >= 400) process.exitCode = 1;
  }
}

if (process.argv[1]?.endsWith("indexnow.ts")) {
  main().catch((err: unknown) => {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  });
}
