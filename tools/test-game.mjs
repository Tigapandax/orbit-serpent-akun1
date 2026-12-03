// Headless test for ORBIT SERPENT: autopilot collects stars, score climbs,
// then a forced wall crash reaches game over, and R restarts.
// Usage: node tools/test-game.mjs
import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";
import path from "node:path";
import os from "node:os";

const here = path.dirname(fileURLToPath(import.meta.url));
const gameUrl = "file://" + path.join(here, "..", "game", "index.html") + "?auto=1";
const shotsDir = path.join(here, "..", "shots");
const exe = path.join(os.homedir(), ".cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell");

const browser = await chromium.launch({ executablePath: exe });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
await page.goto(gameUrl);
await page.waitForTimeout(600);

// Fast-forward the simulation deterministically through the test hook.
const sim = await page.evaluate(() => {
  const g = window.__orbit;
  let steps = 0;
  while (steps < 4000 && !g.state.over) { g.stepOnce(); steps++; }
  return { steps, score: g.state.score, stars: g.state.stars, over: g.state.over, len: g.state.snake.length };
});
console.log("autopilot sim:", JSON.stringify(sim));

// Screenshot mid-game (restart, let it play in real time briefly).
await page.evaluate(() => window.__orbit.reset());
await page.waitForTimeout(2600);
await page.screenshot({ path: path.join(shotsDir, "gameplay.png") });
const mid = await page.evaluate(() => ({ score: window.__orbit.state.score, stars: window.__orbit.state.stars, over: window.__orbit.state.over }));
console.log("realtime 2.6s:", JSON.stringify(mid));

// Forced crash: autopilot off, drive right into the wall.
const crash = await page.evaluate(() => {
  const g = window.__orbit;
  g.state.autopilot = false;
  g.reset();
  g.state.autopilot = false;
  let steps = 0;
  while (steps < 200 && !g.state.over) { g.setDir(1, 0); g.stepOnce(); steps++; }
  return { steps, over: g.state.over, score: g.state.score };
});
console.log("forced crash:", JSON.stringify(crash));
await page.waitForTimeout(400);
await page.screenshot({ path: path.join(shotsDir, "gameover.png") });

// Restart with R key.
await page.keyboard.press("r");
await page.waitForTimeout(300);
const restarted = await page.evaluate(() => ({ over: window.__orbit.state.over, score: window.__orbit.state.score }));
console.log("after R:", JSON.stringify(restarted));

const pass =
  sim.stars >= 5 && sim.score === sim.stars * 10 &&
  crash.over === true && restarted.over === false && restarted.score === 0;
console.log(pass ? "TEST PASS" : "TEST FAIL");
await browser.close();
process.exit(pass ? 0 : 1);
