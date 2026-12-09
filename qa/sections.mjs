import { chromium } from "playwright";
const url = process.argv[2] ?? "http://localhost:3005";
const ids = ["weddings","destinations","expertise","vision","behind","stories","journal","consultation"];
const b = await chromium.launch();
for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  const ctx = await b.newContext({ viewport: vp });
  await ctx.addInitScript(() => sessionStorage.setItem("cw-intro", "1"));
  const page = await ctx.newPage();
  const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  page.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  await page.goto(url, { waitUntil: "networkidle" });
  const start = await page.evaluate(() => document.getElementById("after-walk").offsetTop);
  const end = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = start; y < end; y += vp.height * 0.5) { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(250); }
  await page.waitForTimeout(1500);
  for (const id of ids) {
    await page.locator(`#${id}`).screenshot({ path: `qa/shots/sec-${vp.width}-${id}.png` });
  }
  await page.locator("footer").screenshot({ path: `qa/shots/sec-${vp.width}-footer.png` });
  console.log(vp.width, "errors", errs.length ? errs : "none");
  await ctx.close();
}
await b.close();
