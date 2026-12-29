export const queryKeys = {
  all: ["all"] as const,
  inventoryContributions: (): string[] => [...queryKeys.all, "contributions"],
  getInventoryContributions: (pageNumber: number): string[] => [
    ...queryKeys.all,
    "contributions",
    pageNumber.toString(),
  ],
  inventory: (): string[] => [...queryKeys.all, "inventory"],
};
