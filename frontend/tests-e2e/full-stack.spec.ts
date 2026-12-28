import { expect, test } from "@playwright/test";

const APP_URL = "http://localhost:8099/";

test("add a record, see it in the table, delete it", async ({ page }) => {
  await page.goto(APP_URL);
  await expect(
    page.getByRole("heading", { name: "Pellet inventory" }),
  ).toBeVisible();

  await page.getByLabel("Date").fill("2026-05-01");
  await page.getByLabel("Bags").fill("33");
  await page.getByRole("button", { name: "Add record" }).click();

  const row = page.getByRole("row", { name: /33/ });
  await expect(row).toBeVisible();
  await expect(
    page.getByRole("img", { name: "Pellet stock over time" }),
  ).toBeVisible();

  await page
    .getByRole("button", { name: "Delete record of 2026-05-01" })
    .click();
  await expect(row).toHaveCount(0);
});
