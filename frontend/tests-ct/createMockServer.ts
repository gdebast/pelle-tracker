import { type Page } from "playwright";

import {
  InventoryContributionRequest,
  InventoryContributionsResponse,
  InventoryPoint,
  InventoryResponse,
} from "../src/api";

export async function createMockServer(page: Page) {
  let nextId = 0;
  let db: InventoryContributionsResponse[] = [];
  await page.route("**/api/inventorycontributions", async (route) => {
    const request = route.request();
    if (request.method() === "POST") {
      const body = request.postDataJSON() as InventoryContributionRequest;
      const created: InventoryContributionsResponse = { id: nextId++, ...body };
      db = [...db, created];
      return route.fulfill({ status: 201, json: created });
    }
    return route.fulfill({ json: db });
  });

  await page.route("**/api/inventorycontributions/*", async (route) => {
    const id = Number(route.request().url().split("/").pop());
    db = db.filter((r) => r.id !== id);
    return route.fulfill({ status: 204 });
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
