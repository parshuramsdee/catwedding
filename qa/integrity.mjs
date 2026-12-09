import { chromium } from "playwright";
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.addInitScript(() => sessionStorage.setItem("cw-intro", "1"));
await p.goto(process.argv[2] ?? "http://localhost:3005", { waitUntil: "networkidle" });
const r = await p.evaluate(() => {
  const ids = [...document.querySelectorAll("[id]")].map((e) => e.id);
  const dup = ids.filter((v, i) => ids.indexOf(v) !== i);
  const broken = [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute("href")).filter((h) => h.length > 1 && !document.getElementById(h.slice(1)));
  const noAlt = [...document.querySelectorAll("img")].filter((i) => !i.hasAttribute("alt")).length;
  const h = [...document.querySelectorAll("h1,h2")].map((e) => e.tagName + ":" + e.textContent.trim().slice(0, 40));
  return { dup: [...new Set(dup)], broken: [...new Set(broken)], noAlt, h1: h.filter((x) => x.startsWith("H1")).length, h2: h.filter((x) => x.startsWith("H2")) };
});
console.log(JSON.stringify(r, null, 1));
// form on the real page
await p.locator("#consultation").scrollIntoViewIfNeeded();
await p.getByRole("button", { name: /begin your story/i }).click(); await p.waitForTimeout(500);
console.log("empty submit invalid fields:", await p.locator("#consultation [aria-invalid=true]").count(), "focus:", await p.evaluate(() => document.activeElement?.getAttribute("role") || document.activeElement?.tagName));
await b.close();
