// Visual QA: screenshots each section at desktop + mobile, logs console errors,
// and reports whether WebGL booted and the hero fits the first viewport.
// Usage: node scripts/shots.mjs [baseUrl]   (needs `npm start` running)
import puppeteer from "puppeteer-core";
import { mkdirSync } from "node:fs";

const base = process.argv[2] || "http://localhost:3100";
const chrome = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const theme = process.env.THEME || "light";
const out = theme === "dark" ? "qa-shots/dark" : "qa-shots";
mkdirSync(out, { recursive: true });

const sections = ["top", "platform", "intelligence", "challenges", "control", "faq", "get-started"];
const viewports = [
  { name: "desktop", width: 1440, height: 900, mobile: false },
  { name: "laptop", width: 1366, height: 768, mobile: false },
  { name: "mobile", width: 390, height: 844, mobile: true },
];

const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: "new",
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
});

for (const vp of viewports) {
  const page = await browser.newPage();
  await page.evaluateOnNewDocument((t) => {
    try {
      localStorage.setItem("theme", t);
    } catch {}
  }, theme);
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  await page.setUserAgent(`Mozilla/5.0 ZephraQA ${vp.mobile ? "Mobile" : "Desktop"}`);
  await page.setViewport({ width: vp.width, height: vp.height, isMobile: vp.mobile, hasTouch: vp.mobile, deviceScaleFactor: 1 });
  await page.goto(base, { waitUntil: "load", timeout: 90000 });
  await new Promise((r) => setTimeout(r, 3500));

  const fold = await page.evaluate(() => {
    const vh = window.innerHeight;
    const bottom = (sel) => document.querySelector(sel)?.getBoundingClientRect().bottom ?? -1;
    return {
      webgl: document.documentElement.classList.contains("webgl"),
      h1Bottom: Math.round(bottom("#hero-title")),
      formBottom: Math.round(bottom('#top a[href*="demo"]')),
      trustBottom: Math.round(bottom("#top > div:last-child")),
      vh,
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
    };
  });
  console.log(vp.name, JSON.stringify(fold));
  await page.screenshot({ path: `${out}/${vp.name}-00-fold.png` });

  if (vp.name !== "laptop") {
    for (const id of sections.slice(1)) {
      await page.evaluate((id) => {
        const el = document.getElementById(id);
        window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + (id === "control" ? window.innerHeight * 0.9 : 0));
      }, id);
      await new Promise((r) => setTimeout(r, 1800));
      await page.screenshot({ path: `${out}/${vp.name}-${String(sections.indexOf(id)).padStart(2, "0")}-${id}.png` });
    }
  }
  if (errors.length) console.log(`  ${vp.name} errors:`, errors.slice(0, 8));
  await page.close();
}

await browser.close();
