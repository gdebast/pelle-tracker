import { expect, test } from "@playwright/experimental-ct-react";
import { fileURLToPath } from "node:url";
import { ImportInventoryContributionInput } from "../../../src/components/ImportInventoryContributionInput/ImportInventoryContributionInput";

test("trigger import file button", async ({ page, mount }) => {
  let triggered = false;
  const onFileSelected = () => {
    triggered = true;
  };
  const component = await mount(
    <ImportInventoryContributionInput
      disable={false}
      onFileSelected={onFileSelected}
    />,
  );

  const fileChooserPromise = page.waitForEvent("filechooser");
  const importButton = component.getByText("Import");
  await importButton.click();
  const fileChooser = await fileChooserPromise;
  const csvPath = fileURLToPath(new URL("./data.csv", import.meta.url));
  await fileChooser.setFiles(csvPath);

  await expect.poll(() => triggered).toBe(true);
});

test("button is deactivated", async ({ mount }) => {
  const component = await mount(
    <ImportInventoryContributionInput
      disable={true}
      onFileSelected={() => {}}
    />,
  );

  const importButton = component.getByText("Import");
  await expect(importButton).toBeDisabled();
});
