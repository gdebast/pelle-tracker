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
});

test("adding 6 records, charts shows 7, table shows 5 and 1 on the other table page", async ({
  page,
  mount,
}) => {
  await createMockServer(page);
  const app = await mount(<App />);

  // add 6 records and count points on chart
  const dateField = app.getByLabel("Date");
  const quantityField = app.getByLabel("Bags");
  const createButton = app.getByRole("button", { name: "Add record" });
  for (let id = 1; id <= 6; id++) {
    await dateField.fill(`2026-01-0${id}`);
    await quantityField.fill(id.toString());
    await createButton.click();
    await expect(app.locator(".recharts-line-dots circle")).toHaveCount(id + 1);
  }

  // check that the table shows 5
  const rows = app.getByRole("row");
  await expect(rows).toHaveCount(6);

  // go to next page and expect 1 other
  const nextPageButton = app.getByRole("button", { name: "increase page" });
  const previousPageButton = app.getByRole("button", { name: "decrease page" });
  await expect(previousPageButton).toBeDisabled();
  await nextPageButton.click();
  await expect(rows).toHaveCount(2);
  await expect(nextPageButton).toBeDisabled();
});
