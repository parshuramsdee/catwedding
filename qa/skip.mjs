import { chromium } from "playwright";
const url = process.argv[2] ?? "http://localhost:3005";
const b = await chromium.launch();
for (const [name, vp] of [["d", { width: 1440, height: 900 }], ["m", { width: 390, height: 844 }]]) {
  const ctx = await b.newContext({ viewport: vp });
  await ctx.addInitScript(() => sessionStorage.setItem("cw-intro", "1"));
  const page = await ctx.newPage();
  const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  await page.goto(url, { waitUntil: "networkidle" });
  const walk = await page.evaluate(() => { const w = document.getElementById("walk"); return { top: w.offsetTop, h: w.offsetHeight }; });
  const vis = () => page.evaluate(() => [...document.querySelectorAll("#walk a[href^='#']")].filter(a => getComputedStyle(a).visibility === "visible" && a.closest("[data-scene]") === null).map(a => a.textContent.trim()));

  // travelling down inside the walk
  await page.mouse.wheel(0, 0);
  await page.evaluate((y) => scrollTo(0, y), walk.top + walk.h * 0.3);
  await page.waitForTimeout(300);
  await page.evaluate(() => scrollBy(0, 200));
  await page.waitForTimeout(600);
  console.log(name, "down: visible skip =", await vis());
  await page.click("#walk a[href='#after-walk']");
  await page.waitForTimeout(600);
  await page.screenshot({ path: `qa/shots/skip-${name}-down-mid.png` });
  await page.waitForTimeout(1600);
  const afterDown = await page.evaluate(() => ({ y: Math.round(scrollY), target: Math.round(document.getElementById("after-walk").getBoundingClientRect().top), focus: document.activeElement.id, state: document.querySelector("[data-state]").dataset.state }));
  console.log(name, "after down:", afterDown);
  await page.screenshot({ path: `qa/shots/skip-${name}-down-end.png` });

  // come back up into the walk from below
  await page.evaluate((y) => scrollTo(0, y), walk.top + walk.h - vp.height - 50);
  await page.waitForTimeout(300);
  await page.evaluate(() => scrollBy(0, -300));
  await page.waitForTimeout(600);
  console.log(name, "up: visible skip =", await vis());
  await page.click("#walk a[href='#journey']");
  await page.waitForTimeout(600);
  await page.screenshot({ path: `qa/shots/skip-${name}-up-mid.png` });
  await page.waitForTimeout(1600);
  const afterUp = await page.evaluate(() => ({ journeyTop: Math.round(document.getElementById("journey").getBoundingClientRect().top), focus: document.activeElement.id }));
  console.log(name, "after up:", afterUp);
  await page.screenshot({ path: `qa/shots/skip-${name}-up-end.png` });
  console.log(name, "errors", errs.length ? errs : "none");
  await ctx.close();
}
await b.close();
