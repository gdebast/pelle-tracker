import { expect, test } from "@playwright/experimental-ct-react";
import { createMockServer } from "./createMockServer";
import App from "../src/App";

test("load records, adding, deleting and view it in table and chart", async ({
  page,
  mount,
}) => {
  await createMockServer(page);
  const app = await mount(<App />);

  //  Add one record
  await app.getByLabel("Date").fill("2026-01-01");
  await app.getByLabel("Bags").fill("10");
  await app.getByRole("button", { name: "Add record" }).click();

  // check that one is added in the table and in the chart
  const rows = app.getByRole("row");
  await expect(rows).toHaveCount(2);
  await expect(app.locator(".recharts-line-dots circle")).toHaveCount(2);

  // delete the contribution
  await rows.getByRole("button").click();

  // there is no chart anymore and an empty table
  await expect(rows).toHaveCount(1);
  const noDataParagraph = app.getByLabel("no data");
  await expect(noDataParagraph).toHaveText(
    "No records yet. Add your first one below.",
  );

  await page.pause();
});
