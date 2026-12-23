import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type InventoryContributionRequest } from "../api";
import { useCallback, useState } from "react";
import { importCsv } from "./importCsv";
import { queryKeys } from "./querykeys";

type useCreateInventoryContributionsReturn = {
  errors: string[] | null;
  importInventoryContributions: (file: File) => void;
  isImportPending: boolean;
};

export function useCreateInventoryContributions(): useCreateInventoryContributionsReturn {
  const qc = useQueryClient();
  const [globalError, setGlobalError] = useState<string[] | null>(null);
  const { mutate, isPending } = useMutation({
    mutationFn: (r: InventoryContributionRequest[]) =>
      api.createInventoryContributions(r),
    onSuccess: () =>
      qc.invalidateQueries({
        queryKey: queryKeys.all,
      }),
    onError: (error) => setGlobalError([error.message]),
  });
  const importInventoryContributions = useCallback(
    (file: File) => {
      importCsv(
        file,
        (req) => {
          setGlobalError(null);
          mutate(req);
        },
        (errors) => {
          setGlobalError(errors.map((err) => err.message));
        },
      );
    },
    [mutate, setGlobalError],
  );
  return {
    errors: globalError,
    importInventoryContributions,
    isImportPending: isPending,
  };
}
