import { type Page } from "playwright";

import {
  InventoryContributionRequest,
  InventoryContributionResponse,
  InventoryPoint,
  InventoryResponse,
} from "../src/api";

export async function createMockServer(page: Page) {
  let nextId = 0;
  let db: InventoryContributionResponse[] = [];
  await page.route("**/api/inventorycontributions", async (route) => {
    const request = route.request();
    if (request.method() === "POST") {
      const body = request.postDataJSON() as InventoryContributionRequest;
      const created: InventoryContributionResponse = { id: nextId++, ...body };
      db = [...db, created];
      return route.fulfill({ status: 201, json: created });
    }
    return route.fulfill({ json: { count: db.length, contributions: db } });
  });

  await page.route("**/api/inventorycontributions/*", async (route) => {
    const id = Number(route.request().url().split("/").pop());
    db = db.filter((r) => r.id !== id);
    return route.fulfill({ status: 204 });
  });

  await page.route("**/api/inventorycontributions?*", async (route) => {
    const url = new URL(route.request().url());
    const top = Number(url.searchParams.get("top"));
    const skip = Number(url.searchParams.get("skip"));
    const contributions: InventoryContributionResponse[] = [];
    db.forEach((contr, index) => {
      if (index + 1 > skip && index + 1 <= top + skip) {
        contributions.push(contr);
      }
    });
    return route.fulfill({
      json: { count: db.length, contributions: contributions },
    });
  });

  await page.route("**/api/inventory", async (route) => {
    const inventoryPoints: InventoryPoint[] = [];
    let inventory = 0;
    db.forEach((contr) => {
      inventory += contr.quantity;
      inventoryPoints.push({ date: contr.date, inventory: inventory });
    });
    const response: InventoryResponse = { points: inventoryPoints };
    return route.fulfill({ json: response });
  });
}
