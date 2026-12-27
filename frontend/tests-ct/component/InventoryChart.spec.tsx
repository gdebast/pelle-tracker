import { expect, test } from "@playwright/experimental-ct-react";
import { InventoryChart } from "../../src/components/InventoryChart";
import { InventoryResponse } from "../../src/api";

test("shows an empty state when there are no records", async ({ mount }) => {
  const component = await mount(<InventoryChart inventory={{ points: [] }} />);
  await expect(component.getByText("No records yet")).toBeVisible();
});

test("draws the chart when there are records", async ({ mount }) => {
  const inventory: InventoryResponse = {
    points: [
      { date: "2026-01-01", inventory: 40 },
      { date: "2026-01-20", inventory: 25 },
      { date: "2026-02-10", inventory: 60 },
    ],
  };
  // ResponsiveContainer takes the size of its parent, so the parent needs a width.
  const component = await mount(
    <div style={{ width: 700 }}>
      <InventoryChart inventory={inventory} />
    </div>,
  );

  await expect(
    component.getByRole("img", { name: "Pellet stock over time" }),
  ).toBeVisible();
  await expect(component.locator(".recharts-line-curve")).toBeVisible();
  // one dot per record + one for the "extended to today" point
  await expect(component.locator(".recharts-line-dots circle")).toHaveCount(4);
});
