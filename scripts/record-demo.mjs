// Records a real, live walkthrough of the deployed Pellucid app --
// https://pellucid.app (marketing) and https://app.pellucid.app (product) --
// used to produce public/demo.mp4, the video "Watch Demo" (Hero.tsx) plays.
// Every screen, every piece of data shown, is real: a genuine signup
// against the live control plane, a genuine login, and a genuine detection
// using a real, currently-cached ThreatFox indicator (47.86.9.253,
// botnet_cc/Cobalt Strike) assigned to a demo asset -- not a mocked or
// scripted UI. Re-run this by hand after a meaningful product change (new
// screens, a redesign) rather than on a schedule -- it isn't part of the
// build. Requires `npm install --save-dev playwright && npx playwright
// install chromium` (not a permanent devDependency, since no other tooling
// here needs a full browser download). Produces a raw .webm; convert it
// with ffmpeg before replacing public/demo.mp4:
//   ffmpeg -i out/*.webm -c:v libx264 -profile:v high -pix_fmt yuv420p \
//     -movflags +faststart -crf 23 -preset slow -an public/demo.mp4
import { chromium } from "playwright";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, "..", "out");
const STAMP = Date.now();
const COMPANY = "Acme Robotics";
const EMAIL = `demo-${STAMP}@example.com`;
const PASSWORD = "DemoPassword123!";
const REAL_MALICIOUS_IP = "47.86.9.253"; // live ThreatFox indicator, confirmed cached in prod DB

async function main() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    recordVideo: { dir: OUT_DIR, size: { width: 1440, height: 900 } },
  });
  const page = await context.newPage();
  const pause = (ms) => page.waitForTimeout(ms);
  const nav = async (href, waitForText) => {
    await page.locator(`a[href="${href}"]`).click();
    if (waitForText) await page.getByText(waitForText).first().waitFor({ timeout: 10000 });
    await pause(1200);
  };

  // 1. Marketing homepage -- establishing shot
  await page.goto("https://pellucid.app/", { waitUntil: "networkidle" });
  await pause(2500);
  await page.mouse.wheel(0, 600);
  await pause(1800);
  await page.mouse.wheel(0, 900);
  await pause(1800);

  // 2. Sign up (real, against the live control plane)
  await page.goto("https://app.pellucid.app/#/signup", { waitUntil: "networkidle" });
  await pause(800);
  await page.getByLabel("Company").fill(COMPANY);
  await pause(300);
  await page.getByLabel("Email").fill(EMAIL);
  await pause(300);
  await page.getByLabel("Password", { exact: true }).fill(PASSWORD);
  await pause(300);
  await page.getByRole("combobox").click();
  await pause(400);
  await page.getByRole("option", { name: /Starter/ }).click();
  await pause(600);
  await page.getByRole("button", { name: "Sign up" }).click();
  await page.getByText("You're all set").waitFor({ timeout: 20000 });
  await pause(3000);

  // 3. Log in with the account just created
  await page.getByRole("link", { name: "Continue to login" }).click();
  await page.getByLabel("Email").waitFor();
  await pause(500);
  await page.getByLabel("Email").fill(EMAIL);
  await pause(300);
  await page.getByLabel("Password").fill(PASSWORD);
  await pause(300);
  await page.getByRole("button", { name: "Log in" }).click();
  await page.getByText("Dashboards", { exact: true }).first().waitFor({ timeout: 20000 });
  await pause(2500);

  // 4. Dashboards -- embedded Grafana. list_tenant_dashboards() mints/uses a
  // per-org Grafana service-account token and calls the Grafana API live,
  // so the first load after a fresh signup can take several real seconds --
  // wait for the loading state to clear rather than a fixed pause.
  await page.getByText("Loading…").waitFor({ state: "hidden", timeout: 20000 }).catch(() => {});
  await pause(1000);
  const tabs = page.getByRole("tab");
  const tabCount = await tabs.count();
  for (let i = 0; i < Math.min(tabCount, 3); i++) {
    await tabs.nth(i).click();
    await pause(2500);
  }

  // 5. Compliance -- real auto-assessment against live platform state
  await nav("#/compliance", "Compliance Readiness");
  await page.getByRole("button", { name: "Re-check now" }).click();
  await pause(2500);

  // 6. Assets -- add a real asset, IP set to a live, currently-cached
  //    malicious indicator so the Threat Intel correlation step below
  //    produces a genuine detection, not a scripted one.
  await nav("#/assets", "Assets");
  await page.getByRole("button", { name: "Add asset" }).click();
  const assetDialog = page.getByRole("dialog");
  await assetDialog.waitFor();
  await pause(500);
  await page.getByPlaceholder("web-01.internal").fill("edge-gateway-01");
  await pause(300);
  await page.getByPlaceholder("10.0.0.5").fill(REAL_MALICIOUS_IP);
  await pause(300);
  await page.getByPlaceholder("Ubuntu 22.04").fill("Ubuntu 22.04");
  await pause(300);
  await assetDialog.getByRole("combobox").click();
  await pause(300);
  await page.getByRole("option", { name: "High" }).click();
  await pause(400);
  await assetDialog.getByRole("button", { name: "Add asset" }).click();
  await pause(1800);

  // 7. Threat Intel -- correlate, show the real detection
  await nav("#/threat-intel", "Threat Intel");
  await page.getByRole("button", { name: "Check my assets now" }).click();
  await pause(2500);

  // 8. Cases -- open an investigation
  await nav("#/cases", "Cases");
  await page.getByRole("button", { name: "New case" }).click();
  const caseDialog = page.getByRole("dialog");
  await caseDialog.waitFor();
  await pause(500);
  await page.getByLabel("Title").fill("Investigate flagged asset edge-gateway-01");
  await pause(300);
  await page.getByLabel("Description").fill("Correlated against a live ThreatFox indicator -- Cobalt Strike C2 beacon.");
  await pause(300);
  await caseDialog.getByRole("button", { name: "Create case" }).click();
  await pause(2000);

  // 9. Security Alerts -- raise and acknowledge
  await nav("#/security-alerts", "Alerts");
  await page.getByRole("button", { name: "New alert" }).click();
  const alertDialog = page.getByRole("dialog");
  await alertDialog.waitFor();
  await pause(500);
  await page.getByLabel("Title").fill("C2 beacon detected on edge-gateway-01");
  await pause(300);
  await alertDialog.getByRole("combobox").click();
  await pause(300);
  await page.getByRole("option", { name: "Critical" }).click();
  await pause(400);
  await alertDialog.getByRole("button", { name: "Create alert" }).click();
  await pause(2000);
  const ackButton = page.getByRole("button", { name: "Acknowledge" }).first();
  if (await ackButton.isVisible().catch(() => false)) {
    await ackButton.click();
    await pause(1800);
  }

  // 10. Account -- API keys + team
  await nav("#/account", "API keys");
  await pause(2500);

  await page.close();
  await context.close();
  await browser.close();
  console.log("DONE", EMAIL);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
