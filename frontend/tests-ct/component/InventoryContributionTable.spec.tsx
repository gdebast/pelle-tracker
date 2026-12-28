import { expect, test } from "@playwright/experimental-ct-react";
import { InventoryContributionTable } from "../../src/components/InventoryContributionTable";
import { InventoryContributionResponse } from "../../src/api";

test("Inventory contributions are listed and presented as given by backend", async ({
  mount,
}) => {
  const inventoryContributions: InventoryContributionResponse[] = [
    { id: 1, quantity: 1, date: "2026-01-01" },
    { id: 2, quantity: 2, date: "2026-01-02" },
  ];
  const onDelete = () => {};
  const component = await mount(
    <InventoryContributionTable
      records={inventoryContributions}
      onDelete={onDelete}
    />,
  );

  const rows = component.getByRole("row");
  const headerRow = rows.nth(0);
  expect(headerRow.getByRole("columnheader", { name: "Date" })).toBeVisible();
  expect(headerRow.getByRole("columnheader", { name: "Bags" })).toBeVisible();
  const firstContribution = rows.nth(1);
  expect(
    firstContribution.getByRole("cell", { name: "01 Jan 26" }),
  ).toBeVisible();
  expect(
    firstContribution.getByRole("cell", { name: "1", exact: true }),
  ).toBeVisible();
  const secondContribution = rows.nth(2);
  expect(
    secondContribution.getByRole("cell", { name: "02 Jan 26" }),
  ).toBeVisible();
  expect(
    secondContribution.getByRole("cell", { name: "2", exact: true }),
  ).toBeVisible();
});

test("Pressing delete button deletes one inventory contribution", async ({
  mount,
}) => {
  let inventoryContributions: InventoryContributionResponse[] = [
    { id: 1, quantity: 1, date: "2026-01-01" },
  ];
  const onDelete = (id: number) => {
    inventoryContributions = inventoryContributions.filter(
      (contr) => contr.id !== id,
    );
  };
  const component = await mount(
    <InventoryContributionTable
      records={inventoryContributions}
      onDelete={onDelete}
    />,
  );

  const deleteButton = component.getByRole("button", { name: "Delete" });
  await deleteButton.click();

  expect(inventoryContributions).toHaveLength(0);
});
