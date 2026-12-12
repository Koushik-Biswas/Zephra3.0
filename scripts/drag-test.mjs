// Interaction QA: grabs and throws the hero prism and the vault, and checks the
// shards react to the cursor. Saves before/after screenshots to qa-shots/.
import puppeteer from "puppeteer-core";
const base = process.argv[2] || "http://localhost:3100";
const b = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: "new", args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const p = await b.newPage();
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
await p.setViewport({ width: 1440, height: 900 });
await p.goto(base, { waitUntil: "networkidle0" });
await p.waitForFunction(() => document.documentElement.classList.contains("webgl"), { timeout: 30000 });
await new Promise((r) => setTimeout(r, 1500));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function drag(selector, dx, name) {
  const box = await p.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, cursor: getComputedStyle(document.querySelector(s)).cursor }; }, selector);
  await p.screenshot({ path: `qa-shots/drag-${name}-before.png` });
  await p.mouse.move(box.x, box.y);
  await p.mouse.down();
  for (let i = 1; i <= 8; i++) { await p.mouse.move(box.x + (dx * i) / 8, box.y + (i % 2 ? 20 : -10)); await wait(30); }
  await p.mouse.up();
  await wait(500);
  await p.screenshot({ path: `qa-shots/drag-${name}-after.png` });
  console.log(name, "cursor:", box.cursor);
}

await drag('[data-anchor="prism"]', 420, "prism");
await p.evaluate(() => document.getElementById("intelligence").scrollIntoView());
await wait(2500);
await drag('[data-anchor="shards"]', -300, "shards");
await p.evaluate(() => document.getElementById("get-started").scrollIntoView());
await wait(2500);
await drag('[data-anchor="vault"]', 500, "vault");
console.log("errors:", errors.length ? errors : "none");
await b.close();
