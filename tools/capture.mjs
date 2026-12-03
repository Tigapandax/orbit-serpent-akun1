// Records the three video scenes with headless Chromium (real browser capture).
// Output: tools/clips/scene-a.webm, scene-b.webm, scene-c.webm (1920x1080).
import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";
import path from "node:path";
import os from "node:os";
import fs from "node:fs";

const here = path.dirname(fileURLToPath(import.meta.url));
const clipsDir = path.join(here, "clips");
fs.mkdirSync(clipsDir, { recursive: true });
const exe = path.join(os.homedir(), ".cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell");
const browser = await chromium.launch({ executablePath: exe });

async function record(name, url, seconds, viewport, dsf, prepare) {
  const ctx = await browser.newContext({
    viewport,
    deviceScaleFactor: dsf,
    recordVideo: { dir: clipsDir, size: { width: 1920, height: 1080 } },
  });
  const page = await ctx.newPage();
  await page.goto(url);
  if (prepare) await prepare(page);
  await page.waitForTimeout(seconds * 1000);
  const video = page.video();
  await ctx.close();
  const src = await video.path();
  const dst = path.join(clipsDir, name);
  fs.renameSync(src, dst);
  console.log(name, "->", dst);
}

await record("scene-a.webm", "file://" + path.join(here, "scene-prompt.html"), 3.4, { width: 1920, height: 1080 }, 1);
await record("scene-b.webm", "file://" + path.join(here, "scene-agent.html"), 4.4, { width: 1920, height: 1080 }, 1);
await record(
  "scene-c.webm",
  "file://" + path.join(here, "..", "game", "index.html") + "?auto=1&scale=1.5",
  10.5,
  { width: 1920, height: 1080 },
  1,
  async (page) => {
    // Fill the 1920x1080 frame: backing store is already 1920x1080 via ?scale=1.5.
    await page.evaluate(() => {
      const c = document.getElementById("game");
      c.style.width = "1920px";
      c.style.height = "1080px";
    });
    // Pre-grow the serpent so the clip opens mid-game with a healthy score.
    const pre = await page.evaluate(() => {
      const g = window.__orbit;
      let n = 0;
      while (n < 110 && !g.state.over) { g.stepOnce(); n++; }
      return { score: g.state.score, stars: g.state.stars, len: g.state.snake.length };
    });
    console.log("pre-grown:", JSON.stringify(pre));
    const end = await page.evaluate(() => ({ score: window.__orbit.state.score, stars: window.__orbit.state.stars }));
    console.log("at record start:", JSON.stringify(end));
  }
);

await browser.close();
console.log("capture done");
