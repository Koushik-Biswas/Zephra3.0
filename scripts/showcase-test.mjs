// Hero showcase QA: frames across the opening sequence (both themes) and a
// check that the callout card stays fully inside the frame for the whole orbit.
// Usage: node scripts/showcase-test.mjs [baseUrl]   (needs `npm start` running)
import puppeteer from "puppeteer-core";
import { mkdirSync } from "node:fs";

const base = process.argv[2] || "http://localhost:3100";
const chrome = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const out = "qa-shots/showcase";
mkdirSync(out, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: "new",
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
});

for (const theme of ["light", "dark"]) {
  for (const vp of [{ w: 1440, h: 900 }, { w: 1280, h: 720 }]) {
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.evaluateOnNewDocument((t) => {
      try {
        localStorage.setItem("theme", t);
      } catch {}
    }, theme);
    await page.setViewport({ width: vp.w, height: vp.h, deviceScaleFactor: 1 });
    await page.goto(base, { waitUntil: "load", timeout: 90000 });
    const ok = await page
      .waitForFunction(() => document.documentElement.classList.contains("showcase"), { timeout: 60000 })
      .then(() => true)
      .catch(() => false);
    if (!ok) {
      console.log(theme, vp.w, "showcase never became ready", errors.slice(0, 5));
      await page.close();
      continue;
    }
    const t0 = Date.now();
    let outside = 0;
    let samples = 0;
    for (const at of [600, 1600, 2600, 4000, 7000, 10000, 13000]) {
      const wait = at - (Date.now() - t0);
      if (wait > 0) await new Promise((r) => setTimeout(r, wait));
      const box = await page.evaluate(() => {
        const card = document.querySelector("#top .will-change-transform");
        const r = card?.getBoundingClientRect();
        return r ? { l: r.left, r: r.right, t: r.top, b: r.bottom, W: innerWidth, H: innerHeight } : null;
      });
      if (box && at > 3500) {
        samples++;
        if (box.l < 0 || box.r > box.W || box.t < 0 || box.b > box.H) outside++;
      }
      if (vp.w === 1440 && [600, 1600, 2600, 4000, 10000].includes(at)) await page.screenshot({ path: `${out}/${theme}-${String(at).padStart(5, "0")}.png` });
    }
    console.log(theme, `${vp.w}x${vp.h}`, `card outside frame in ${outside}/${samples} samples`, errors.length ? errors.slice(0, 5) : "no errors");
    await page.close();
  }
}
await browser.close();
