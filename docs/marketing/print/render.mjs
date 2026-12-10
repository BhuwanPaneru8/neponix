import { pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";

const b = await chromium.launch();
for (const n of ["poster", "teachers"]) {
  const p = await b.newPage();
  await p.goto(pathToFileURL(`${process.cwd()}/${n}.html`).href);
  await p.pdf({ path: `${n}.pdf`, preferCSSPageSize: true, printBackground: true });
  if (process.env.OUT) await p.screenshot({ path: `${process.env.OUT}/${n}.png`, fullPage: true });
}
await b.close();
