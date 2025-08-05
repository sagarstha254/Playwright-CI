import { test, expect } from "@playwright/test";

test("name", async ({ page }) => {
  //n
  await page.goto("https://giblwebportal.server247.info/"); // For Gibl dev server

  await page.locator("#username").fill("admin");
  await page.locator("#passwordInput").fill("1q2w3E*");
  await page.locator('button[name="Action"][value="Login"]').click();

  await expect(page.getByText("Welcome to Dashboard")).toBeVisible();
  await expect(page).toHaveURL(
    "https://giblwebportal.server247.info/dashboard"
  );
  // await expect(page).toHaveTitle(/Welcome/);
});

test.describe("GIBL", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://giblwebportal.server247.info/"); // For Gibl dev server
    await page.locator("#username").fill("admin");
    await page.locator("#passwordInput").fill("1q2w3E*");
    await page.locator('button[name="Action"][value="Login"]').click();
  });

  test("Dashboard navigation", async ({ page }) => {
    await expect(page).toHaveURL(
      "https://giblwebportal.server247.info/dashboard"
    );
  });
});
