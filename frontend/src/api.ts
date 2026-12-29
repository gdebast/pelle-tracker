// NOTE: no leading slash! "api/records" is resolved relative to the page URL,
// which is what makes the app work behind Home Assistant ingress.
const INVENTORY_CONTRIBUTIONS = "api/inventorycontributions";
const INVENTORY_CONTRIBUTIONS_BULK = "api/inventorycontributions/bulk";
const INVENTORY = "api/inventory";

type GetInventoryContributionsRequest = {
  top: number;
  skip: number;
};

export type InventoryContributionsResponse = {
  count: number;
  contributions: InventoryContributionResponse[];
};

export type InventoryContributionResponse = {
  id: number;
  date: string; // "YYYY-MM-DD"
  quantity: number;
};

export type InventoryContributionRequest = Omit<
  InventoryContributionResponse,
  "id"
>;

export type InventoryPoint = {
  inventory: number;
  date: string; // "YYYY-MM-DD"
};

export type InventoryResponse = {
  points: InventoryPoint[];
};

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(
      body?.detail ? JSON.stringify(body.detail) : `HTTP ${res.status}`,
    );
  }
  return res.status === 204 ? (undefined as T) : ((await res.json()) as T);
}

const json = (method: string, body: unknown): RequestInit => ({
  method,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

export const api = {
  getInventoryContributions: (r: GetInventoryContributionsRequest) =>
    request<InventoryContributionsResponse>(
      `${INVENTORY_CONTRIBUTIONS}?top=${r.top}&skip=${r.skip}`,
    ),
  getInventory: () => request<InventoryResponse>(INVENTORY),
  createInventoryContribution: (r: InventoryContributionRequest) =>
    request<InventoryContributionResponse>(
      INVENTORY_CONTRIBUTIONS,
      json("POST", r),
    ),
  createInventoryContributions: (r: InventoryContributionRequest[]) =>
    request<InventoryContributionResponse[]>(
      INVENTORY_CONTRIBUTIONS_BULK,
      json("POST", r),
    ),
  updateInventoryContribution: (id: number, r: InventoryContributionRequest) =>
    request<InventoryContributionResponse>(
      `${INVENTORY_CONTRIBUTIONS}/${id}`,
      json("PUT", r),
    ),
  removeInventoryContribution: (id: number) =>
    request<void>(`${INVENTORY_CONTRIBUTIONS}/${id}`, { method: "DELETE" }),
};
