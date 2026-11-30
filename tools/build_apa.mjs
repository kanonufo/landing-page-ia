import { chromium } from "playwright";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import path from "node:path";
import fs from "node:fs";

// Construye el informe final con formato APA 7 (carta, doble espacio,
// Times New Roman 12 pt y numeración superior derecha).
const PANDOC = "C:\\Users\\juano\\AppData\\Local\\Pandoc\\pandoc.exe";
const md = path.resolve("docs/unidad3/E34_memoria/informe_final_apa.md");
const pdf = path.resolve("docs/unidad3/E34_memoria/informe_final_apa.pdf");
const tmp = md.replace(/\.md$/, ".build.html");
const cssRel = path.relative(path.dirname(md), path.resolve("docs/unidad3/apa.css")).replace(/\\/g, "/");

const r = spawnSync(
  PANDOC,
  [md, "-f", "markdown", "-t", "html5", "--standalone", "--css=" + cssRel, "-o", tmp],
  { stdio: "inherit" }
);
if (r.status !== 0) process.exit(1);

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 816, height: 1056 } });
await page.goto(pathToFileURL(tmp).href, { waitUntil: "networkidle" });
await page.waitForTimeout(600);
await page.pdf({
  path: pdf,
  format: "Letter",
  printBackground: true,
  displayHeaderFooter: true,
  headerTemplate: '<div style="width:100%;font-family:Times New Roman,serif;font-size:12px;text-align:right;"><span class="pageNumber"></span></div>',
  footerTemplate: "<div></div>",
  margin: { top: "1in", bottom: "1in", left: "1in", right: "1in" }
});
await browser.close();
fs.unlinkSync(tmp);
console.log("OK", pdf, fs.statSync(pdf).size);
