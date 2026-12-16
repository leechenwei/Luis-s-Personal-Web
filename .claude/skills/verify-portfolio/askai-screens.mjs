// Ask AI panel test on 11 screen sizes. Gemini is mocked, so no key is needed.
// Run: start a dev server of this project (not in the user's main copy if their own dev server runs),
// then: PORT=3918 PW=<path to playwright package> node .claude/skills/verify-portfolio/askai-screens.mjs
// PW default: the playwright skill's copy. Uses the installed Chrome (channel "chrome"). Screenshots go to ./shots/.
const { chromium, devices } = await import((process.env.PW ?? (await import("node:child_process")).execSync("ls -d ~/.claude/skills/playwright*/node_modules/playwright | head -1").toString().trim()) + "/index.mjs");
import { mkdirSync } from "node:fs"; mkdirSync("shots", { recursive: true });
const b = await chromium.launch({ channel: "chrome" });
const D = devices;
const screens = [
  ["fold-280", { ...D["Galaxy S9+"], viewport: { width: 280, height: 653 } }],
  ["iphone-se-375", D["iPhone SE"]],
  ["iphone-13-390", D["iPhone 13"]],
  ["pixel-7-412", D["Pixel 7"]],
  ["iphone-promax-430", D["iPhone 15 Pro Max"]],
  ["iphone-landscape", D["iPhone 13 landscape"]],
  ["ipad-mini", D["iPad Mini"]],
  ["ipad-landscape", D["iPad Pro 11 landscape"]],
  ["laptop-1280x720", { viewport: { width: 1280, height: 720 } }],
  ["desktop-1440", { viewport: { width: 1440, height: 900 } }],
  ["desktop-1920", { viewport: { width: 1920, height: 1080 } }],
];
const fits = async (p) => {
  const vp = p.viewportSize();
  const box = await p.locator("div.fixed.bottom-24").boundingBox();
  const inp = await p.getByPlaceholder(/Ask about/).boundingBox();
  const hdr = await p.locator("div.fixed.bottom-24 > div").first().evaluate(e => e.scrollWidth <= e.clientWidth + 1);
  const ok = box.x >= 0 && box.y >= 0 && box.x + box.width <= vp.width + 0.5 && box.y + box.height <= vp.height && inp && inp.y + inp.height <= vp.height && hdr;
  return [ok, `${Math.round(box.width)}x${Math.round(box.height)}`];
};
const rows = [];
for (const [name, dev] of screens) {
  const ctx = await b.newContext({ ...dev, colorScheme: "dark" }); const p = await ctx.newPage();
  const errs = []; p.on("pageerror", e => errs.push(e.message.slice(0, 100)));
  await p.route("**/api/ask", r => r.request().method() === "POST"
    ? r.fulfill({ json: { text: "Luis has a CGPA of 3.80 / 4.00 from the University of Malaya [1].", sources: [{ n: 1, source: "education.md", title: "Education", score: 1 }] } })
    : r.continue());
  await p.goto(`http://localhost:${process.env.PORT ?? 3918}`, { waitUntil: "networkidle" });
  const touch = !!dev.hasTouch; const act = (l) => touch ? l.tap() : l.click();
  const res = {};
  await act(p.getByRole("button", { name: "Ask AI about Luis" })); await p.waitForTimeout(500);
  await p.getByPlaceholder(/Ask about/).fill("Whats Luis's CGPA?"); await p.keyboard.press("Enter"); await p.waitForTimeout(900);
  const [fitSmall, sizeSmall] = await fits(p); res.small = sizeSmall;
  const expand = p.getByLabel("Make chat larger"); res.expandBtn = await expand.isVisible();
  let fitBig = true;
  if (res.expandBtn) { await act(expand); await p.waitForTimeout(400); [fitBig, res.big] = await fits(p); }
  await p.screenshot({ path: `shots/${name}-chat.png` });
  await act(p.locator('button[aria-label^="Open source 1"]').first()); await p.waitForTimeout(900);
  const kbOpen = await p.getByText("Back to chat").isVisible();
  await p.locator("[data-lenis-prevent]").first().evaluate(e => e.scrollTop = 3000); await p.waitForTimeout(300);
  const barAfterScroll = await p.getByText("Back to chat").isVisible();
  await p.screenshot({ path: `shots/${name}-kb.png` });
  await act(p.getByText("Back to chat")); await p.waitForTimeout(400);
  const back = await p.getByText("CGPA of 3.80").isVisible();
  const taps = []; for (const l of ["New chat", "Toggle knowledge base", "Close chat"]) { const bb = await p.getByLabel(l).boundingBox(); taps.push(Math.round(Math.min(bb.width, bb.height))); }
  await p.reload({ waitUntil: "networkidle" }); await act(p.getByRole("button", { name: "Ask AI about Luis" })); await p.waitForTimeout(500);
  const kept = await p.getByText("CGPA of 3.80").isVisible();
  await act(p.getByLabel("New chat")); await p.waitForTimeout(300);
  const cleared = !(await p.getByText("CGPA of 3.80").isVisible());
  await act(p.getByLabel("Close chat")); await p.waitForTimeout(400);
  const closed = !(await p.getByPlaceholder(/Ask about/).isVisible());
  rows.push({ screen: name, vp: `${p.viewportSize().width}x${p.viewportSize().height}`, small: res.small, big: res.big ?? "-", fitSmall, fitBig, kbOpen, barAfterScroll, back, kept, cleared, closed, minTap: Math.min(...taps), errors: errs.length });
  await ctx.close();
}
console.table(rows); await b.close();
