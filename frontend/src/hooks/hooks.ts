import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, type InventoryContributionRequest } from "../api";
import { queryKeys } from "./querykeys";

export function useInventoryContributions() {
  return useQuery({
    queryKey: queryKeys.inventoryContributions(),
    queryFn: api.getInventoryContributions,
  });
}

export function useInventory() {
  return useQuery({
    queryKey: queryKeys.inventory(),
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
        queryKey: queryKeys.all,
      }),
  });
}

export function useDeleteInventoryContribution() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => api.removeInventoryContribution(id),
    onSuccess: () =>
      qc.invalidateQueries({
        queryKey: queryKeys.all,
      }),
  });
}
