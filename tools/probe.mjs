// Probe the site's interactive controls in headless Chromium:
// compare indicator switch, economy bar/line toggle, data-table sort.
// Usage: node tools/probe.mjs <repo-dir> <port>
import { chromium } from "playwright-core";
import { spawn } from "node:child_process";

const repo = process.argv[2];
const port = Number(process.argv[3] || 8902);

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
const failures = [];
const check = (name, ok, extra = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${extra ? " — " + extra : ""}`);
  if (!ok) failures.push(name);
};
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 1000 } });
  page.on("pageerror", (err) => failures.push("pageerror: " + err.message));

  // 1. Overview renders 8 KPI cards.
  await page.goto(`http://127.0.0.1:${port}/index.html#/`, { waitUntil: "load" });
  await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 10000 });
  check("overview: 8 KPI cards", (await page.locator(".kpi").count()) === 8);
  check("overview: 2 charts", (await page.locator(".grid-2 svg").count()) === 2);

  // 2. Compare: default indicator GDP per person, Singapore first.
  await page.goto(`http://127.0.0.1:${port}/index.html#/compare`, { waitUntil: "load" });
  await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 10000 });
  const firstRow = await page.locator(".compare-table tbody tr th").first().textContent();
  check("compare: default ranks Singapore first", firstRow.trim().startsWith("Singapore"), firstRow.trim());
  // Click Population: Indonesia must jump to first.
  await page.click('[data-compare-indicator="pop"]');
  await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 10000 });
  const firstRowPop = await page.locator(".compare-table tbody tr th").first().textContent();
  check("compare: Population ranks Indonesia first", firstRowPop.trim().startsWith("Indonesia"), firstRowPop.trim());
  const activeBtn = await page.locator('[data-compare-indicator="pop"].active').count();
  check("compare: Population button shows active", activeBtn === 1);

  // 3. Economy: toggle to Line changes the chart from rects to polyline.
  await page.goto(`http://127.0.0.1:${port}/index.html#/economy`, { waitUntil: "load" });
  await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 10000 });
  check("economy: bar chart has 10 rects", (await page.locator(".card").first().locator("svg rect").count()) === 10);
  await page.click('[data-economy-chart="line"]');
  await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 10000 });
  check("economy: line chart has polyline", (await page.locator(".card svg polyline").count()) === 1);

  // 4. Data: 25 rows; sort by Value reorders (first row changes).
  await page.goto(`http://127.0.0.1:${port}/index.html#/data`, { waitUntil: "load" });
  await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 10000 });
  check("data: 26 indicator rows", (await page.locator(".data-table tbody tr").count()) === 26);
  const before = await page.locator(".data-table tbody tr th").first().textContent();
  await page.click('[data-sort="value"]');
  await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 10000 });
  const after = await page.locator(".data-table tbody tr th").first().textContent();
  check("data: sort by Value reorders rows", before !== after, `${before} -> ${after}`);

  // 5. No external requests at all (offline requirement).
  const external = [];
  page.on("request", (req) => {
    const url = req.url();
    if (!url.startsWith(`http://127.0.0.1:${port}`) && !url.startsWith("data:")) external.push(url);
  });
  await page.goto(`http://127.0.0.1:${port}/index.html#/`, { waitUntil: "networkidle" });
  check("no external requests", external.length === 0, external.join(", "));
} finally {
  await browser.close();
  server.kill();
}
console.log(failures.length ? `FAILURES: ${failures.join("; ")}` : "ALL PROBE CHECKS PASSED");
process.exit(failures.length ? 1 : 0);
