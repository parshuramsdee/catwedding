import { chromium } from "playwright";
const url = process.argv[2] ?? "http://localhost:3005";
const out = "qa/shots";
const b = await chromium.launch();
const N = 7;
for (const [name, vp, reduce] of [["d", { width: 1440, height: 900 }, false], ["m", { width: 390, height: 844 }, false], ["rm", { width: 1440, height: 900 }, true]]) {
  const ctx = await b.newContext({ viewport: vp, reducedMotion: reduce ? "reduce" : "no-preference" });
  await ctx.addInitScript(() => sessionStorage.setItem("cw-intro", "1"));
  const page = await ctx.newPage();
  const errs = [];
  page.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  page.on("pageerror", (e) => errs.push(e.message));
  await page.goto(url, { waitUntil: "networkidle" });
  const top = await page.evaluate(() => document.getElementById("walk").offsetTop);
  const run = await page.evaluate(() => document.getElementById("walk").offsetHeight - innerHeight);
  // chapter.local positions: mid-walk of each chapter, plus a dissolve
  const pts = reduce ? [] : [...Array.from({ length: N }, (_, i) => [i, 0.45]), [0, 0.94], [6, 0.99]];
  for (const [c, l] of pts) {
    await page.evaluate((y) => scrollTo(0, y), top + run * ((c + l) / N));
    await page.waitForTimeout(2200);
    const info = await page.evaluate(() => {
      const st = document.querySelector("#walk [data-chapter]");
      const sc = [...document.querySelectorAll("#walk [data-scene]")].map((s) => {
        const v = s.querySelector("video");
        return `${(+s.style.opacity || 0).toFixed(2)}:${v.currentTime.toFixed(1)}/${(v.duration || 0).toFixed(0)}:s${s.dataset.step}`;
      });
      return `ch=${st.dataset.chapter} ${sc.join(" ")}`;
    });
    console.log(name, c, l, info);
    await page.screenshot({ path: `${out}/walk-${name}-${c}-${l}.png` });
  }
  if (reduce) {
    for (let i = 0; i < N; i += 3) {
      await page.evaluate(([y, h]) => scrollTo(0, y + h * 0), [top + i * vp.height, 0]);
      await page.waitForTimeout(600);
      await page.screenshot({ path: `${out}/walk-rm-${i}.png` });
    }
  }
  const ow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  console.log(name, "overflow", ow, "errors", errs.length ? errs : "none");
  await ctx.close();
}
await b.close();
