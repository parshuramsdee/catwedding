// Screenshot QA at the brief's viewports + horizontal-overflow check.
// usage: node qa/screens.mjs [url]   (dev server must be running)
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const url = process.argv[2] ?? "http://localhost:3005";
const sizes = [[1920,1080],[1440,900],[1280,800],[768,1024],[390,844],[360,800]];
mkdirSync("qa/shots", { recursive: true });

const browser = await chromium.launch();
for (const [w, h] of sizes) {
  const mobile = w < 760;
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(url, { waitUntil: "domcontentloaded" });
  if (w === 1440) { await page.waitForTimeout(1300); await page.screenshot({ path: `qa/shots/${w}x${h}-opening.png` }); }
  await page.waitForTimeout(5000); // opening (~3.6s) + headline reveal
  await page.screenshot({ path: `qa/shots/${w}x${h}-hero.png` });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  await page.mouse.wheel(0, h * 1.2); await page.waitForTimeout(900);
  await page.screenshot({ path: `qa/shots/${w}x${h}-scrolled.png` });
  // each built section, after its reveal has played
  for (const id of ["story","journey","weddings","destinations","expertise","vision","behind","stories","journal","consultation"]) {
    const sec = page.locator(`#${id}`);
    await sec.scrollIntoViewIfNeeded(); await page.mouse.wheel(0, 400); await page.waitForTimeout(2600);
    await sec.screenshot({ path: `qa/shots/${w}x${h}-${id}.png` });
  }
  await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(300);
  await page.getByRole("button", { name: "Menu" }).click(); await page.waitForTimeout(1500);
  await page.screenshot({ path: `qa/shots/${w}x${h}-menu.png` });
  await page.keyboard.press("Escape");
  const focused = await page.evaluate(() => document.activeElement?.textContent?.trim());
  console.log(`${w}x${h}  overflow:${overflow}px  focus-after-esc:"${focused}"  errors:${errors.length ? errors.join("; ") : "none"}`);
  await page.close();
}
// reduced motion: no opening, hero visible at once
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  await page.goto(url, { waitUntil: "domcontentloaded" }); await page.waitForTimeout(600);
  const intro = await page.evaluate(() => document.documentElement.classList.contains("intro"));
  await page.screenshot({ path: "qa/shots/reduced-motion-hero.png" });
  console.log(`reduced-motion  intro-played:${intro}`);
}
await browser.close();
