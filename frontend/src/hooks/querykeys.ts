export const queryKeys = {
  all: ["all"] as const,
  inventoryContributions: () => [...queryKeys.all, "contributions"],
  inventory: () => [...queryKeys.all, "inventory"],
};
