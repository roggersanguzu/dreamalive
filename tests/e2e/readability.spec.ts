import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.use({ reducedMotion: "reduce", navigationTimeout: 60000 });

async function readable(page: Page) {
  const results = await new AxeBuilder({ page }).withRules(["color-contrast"]).analyze();
  expect(results.violations.map(v => ({ rule: v.id, elements: v.nodes.map(n => ({ target: n.target, reason: n.failureSummary })) }))).toEqual([]);
}

async function fits(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
}

test("public pages, menus and contact form stay readable in both themes and narrow layouts", async ({ page }) => {
  test.setTimeout(180000);
  for (const theme of ["light", "dark"] as const) {
    await page.addInitScript(t => localStorage.setItem("dream-alive-experience", JSON.stringify({ theme: t, reducedMotion: true })), theme);
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/");
    await expect(page.locator(".directory-grid .scholarship-card").first()).toBeVisible();
    await readable(page);
    await page.screenshot({ path: `test-results/public-${theme}-desktop.png` });
    await page.getByLabel("Accessibility preferences", { exact: true }).click();
    await readable(page);
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "Support desk", exact: false }).click();
    await expect(page.locator(".portal-contact-dialog")).toBeVisible();
    await readable(page);
    await page.keyboard.press("Escape");
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await fits(page);
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.screenshot({ path: `test-results/public-${theme}-mobile.png` });
    await page.getByRole("button", { name: "Open navigation menu", exact: true }).click();
    await readable(page);
    await page.keyboard.press("Escape");
    await page.locator(".directory-grid .card-footer a").first().click();
    await expect(page.locator(".detail-apply-card")).toBeVisible();
    await readable(page);
    await fits(page);
    await page.goto("/admin/login");
    await expect(page.locator(".da-login-card")).toBeVisible();
    await readable(page);
    await page.setViewportSize({ width: 320, height: 900 });
    await fits(page);
  }
});

test("workspace sections and editor have readable themes and responsive listing cards", async ({ page }) => {
  test.setTimeout(240000);
  test.skip(!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD, "Administrator credentials required.");
  const response = await page.request.post("/api/auth/login", { data: { email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD } }).catch(() => null);
  if (!response?.ok()) throw Error("Administrator sign-in unavailable. Credentials are not logged.");
  for (const theme of ["light", "dark"] as const) {
    await page.addInitScript(t => localStorage.setItem("dream-alive-experience", JSON.stringify({ theme: t, reducedMotion: true })), theme);
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/admin");
    await expect(page.getByRole("heading", { name: "Dashboard", exact: true })).toBeVisible();
    await readable(page);
    await page.screenshot({ path: `test-results/dashboard-${theme}-desktop.png` });
    const navigation = page.locator(".studio-sidebar nav");
    expect(await page.locator(".studio-sidebar").evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
    for (const tab of ["Opportunities", "Drafts", "Account managers", "Support inbox", "Settings"]) {
      await navigation.getByRole("button", { name: new RegExp(tab) }).click();
      await readable(page);
      for (const width of [320, 390, 768, 1024, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await fits(page);
      }
    }
    await navigation.getByRole("button", { name: /Opportunities/ }).click();
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator(".studio-post-table tbody tr").first()).toBeVisible();
    expect(await page.locator(".studio-table-scroll").evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
    await readable(page);
    await page.screenshot({ path: `test-results/listings-${theme}-mobile.png` });
    await page.getByRole("button", { name: "Open workspace navigation", exact: true }).click();
    await readable(page);
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "New opportunity", exact: true }).click();
    await readable(page);
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await fits(page);
    }
    await page.screenshot({ path: `test-results/workspace-${theme}-desktop.png`, fullPage: true });
  }
});
