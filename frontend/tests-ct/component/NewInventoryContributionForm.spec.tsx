import { expect, test } from "@playwright/experimental-ct-react";
import { NewInventoryContributionForm } from "../../src/components/NewInventoryContributionForm";
import { InventoryContributionRequest } from "../../src/api";

test("Inventory contributions are added on click", async ({ mount }) => {
  const addedInventoryContributions: InventoryContributionRequest[] = [];
  const onSubmit = (request: InventoryContributionRequest) => {
    addedInventoryContributions.push(request);
  };
  const component = await mount(
    <NewInventoryContributionForm onSubmit={onSubmit} />,
  );

  await component.getByLabel("Date").fill("2026-02-14");
  await component.getByLabel("Bags").fill("12");
  await component.getByRole("button", { name: "Add record" }).click();

  expect(addedInventoryContributions).toHaveLength(1);
  expect(addedInventoryContributions[0]).toEqual({
    date: "2026-02-14",
    quantity: 12,
  });
  await expect(component.getByLabel("Bags")).toHaveValue("");
});

test("Refuse an empty quantity", async ({ mount }) => {
  const addedInventoryContributions: InventoryContributionRequest[] = [];
  const onSubmit = (request: InventoryContributionRequest) => {
    addedInventoryContributions.push(request);
  };
  const component = await mount(
    <NewInventoryContributionForm onSubmit={onSubmit} />,
  );

  await component.getByRole("button", { name: "Add record" }).click();

  await expect(component.getByRole("alert")).toHaveText(
    "Enter a positive or negative number of bags.",
  );
});

test("Refuse an empty date", async ({ mount }) => {
  const addedInventoryContributions: InventoryContributionRequest[] = [];
  const onSubmit = (request: InventoryContributionRequest) => {
    addedInventoryContributions.push(request);
  };
  const component = await mount(
    <NewInventoryContributionForm onSubmit={onSubmit} />,
  );
  await component.getByLabel("Date").fill("");
  await component.getByLabel("Bags").fill("12");
  await component.getByRole("button", { name: "Add record" }).click();

  await expect(component.getByRole("alert")).toHaveText("Pick a date.");
});
