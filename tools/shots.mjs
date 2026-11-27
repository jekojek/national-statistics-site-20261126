// Take the site's screenshots with headless Chromium: serve app/ locally,
// open each route from shots.json at its viewport, wait for
// window.__shotReady, and save a JPEG. Usage: node tools/shots.mjs <repo-dir> <port>
import { chromium } from "playwright-core";
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const repo = process.argv[2];
const port = Number(process.argv[3] || 8901);
const shots = JSON.parse(readFileSync(join(repo, "shots.json"), "utf8")).shots;

const server = spawn(process.execPath, ["serve.ts", "--port", String(port)], {
  cwd: repo, stdio: ["ignore", "pipe", "pipe"],
});
await new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error("server did not start")), 10000);
  server.stdout.on("data", () => { clearTimeout(timer); resolve(); });
  server.stderr.on("data", (d) => process.stderr.write(d));
});

const browser = await chromium.launch({
  executablePath: `${process.env.HOME}/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell`,
  args: ["--no-sandbox", "--disable-gpu"],
});
try {
  for (const shot of shots) {
    const page = await browser.newPage({ viewport: { width: shot.width, height: shot.height } });
    page.on("pageerror", (err) => console.error("PAGE ERROR:", shot.name, err.message));
    page.on("console", (msg) => { if (msg.type() === "error") console.error("CONSOLE ERROR:", shot.name, msg.text()); });
    await page.goto(`http://127.0.0.1:${port}/index.html${shot.route}`, { waitUntil: "load" });
    try {
      await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 30000 });
    } catch {
      console.error(`TIMEOUT waiting for shot ${shot.name}; saving anyway`);
    }
    // Let the sticky header settle, then capture the viewport.
    await page.waitForTimeout(300);
    await page.screenshot({ path: join(repo, "screenshots", shot.name), type: "jpeg", quality: 82 });
    console.log("saved", shot.name);
    await page.close();
  }
} finally {
  await browser.close();
  server.kill();
}
console.log("done");
