import { expect, test } from "@playwright/experimental-ct-react";
import { InventoryContributionPagingControl } from "../../src/components/InventoryContributionPagingControl";

test("increase and decrease page", async ({ mount }) => {
  let page = 0;
  const component = await mount(
    <InventoryContributionPagingControl
      increasePage={() => page++}
      increasePageDisabled={false}
      decreasePage={() => page--}
      decreasePageDisabled={false}
    />,
  );

  const increaseButton = component.getByRole("button", {
    name: "increase page",
  });
  await increaseButton.click();
  expect(page).toEqual(1);
  const decreaseButton = component.getByRole("button", {
    name: "decrease page",
  });
  await decreaseButton.click();
  expect(page).toEqual(0);
});

test("increase and decrease button are disabled", async ({ mount }) => {
  const component = await mount(
    <InventoryContributionPagingControl
      increasePage={() => {}}
      increasePageDisabled={true}
      decreasePage={() => {}}
      decreasePageDisabled={true}
    />,
  );

  const increaseButton = component.getByRole("button", {
    name: "increase page",
  });
  await expect(increaseButton).toBeDisabled();
  const decreaseButton = component.getByRole("button", {
    name: "decrease page",
  });
  await expect(decreaseButton).toBeDisabled();
});
