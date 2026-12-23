import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, type InventoryContributionRequest } from "./api";

const keys = {
  all: ["root"] as const,
  inventoryContributions: () => [...keys.all, "contributions"],
  inventory: () => [...keys.all, "inventory"],
};

export function useInventoryContributions() {
  return useQuery({
    queryKey: keys.inventoryContributions(),
    queryFn: api.getInventoryContributions,
  });
}

export function useInventory() {
  return useQuery({
    queryKey: keys.inventory(),
    queryFn: api.getInventory,
  });
}

export function useCreateInventoryContribution() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (r: InventoryContributionRequest) =>
      api.createInventoryContribution(r),
    onSuccess: () =>
      qc.invalidateQueries({
        queryKey: keys.all,
      }),
  });
}

export function useDeleteInventoryContribution() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => api.removeInventoryContribution(id),
    onSuccess: () =>
      qc.invalidateQueries({
        queryKey: keys.all,
      }),
  });
}
