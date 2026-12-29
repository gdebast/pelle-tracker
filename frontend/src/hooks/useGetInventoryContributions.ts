import { useQuery } from "@tanstack/react-query";
import { api, type InventoryContributionResponse } from "../api";
import { queryKeys } from "./querykeys";
import { useCallback, useState } from "react";

const PAGE_STEP: number = 5;

type useGetInventoryContributionsResult = {
  inventoryContributions: InventoryContributionResponse[] | null;
  error: Error | null;
  isPending: boolean;
  increasePage: () => void;
  increasePageDisabled: boolean;
  decreasePage: () => void;
  decreasePageDisabled: boolean;
};

export function useGetInventoryContributions(): useGetInventoryContributionsResult {
  const [pageNumber, setPageNumber] = useState<number>(0);

  const queryResult = useQuery({
    queryKey: queryKeys.getInventoryContributions(pageNumber),
    queryFn: (obj) =>
      api.getInventoryContributions({
        top: PAGE_STEP,
        skip: Number(obj.queryKey[2]) * PAGE_STEP,
      }),
  });

  const {
    data: inventoryContributionsResponse,
    error,
    isPending,
  } = queryResult;

  const countInventoryContributions =
    inventoryContributionsResponse?.count ?? 0;
  const maxPageNumber = Math.floor(countInventoryContributions / PAGE_STEP);
  console.log(maxPageNumber, pageNumber);
  const increasePageDisabled = pageNumber === maxPageNumber;
  const decreasePageDisabled = pageNumber === 0;

  const increasePage = useCallback(() => {
    if (increasePageDisabled) return;
    setPageNumber((previousPage) => previousPage + 1);
  }, [increasePageDisabled, setPageNumber]);
  const decreasePage = useCallback(() => {
    if (decreasePageDisabled) return;
    setPageNumber((previousPage) => previousPage - 1);
  }, [decreasePageDisabled, setPageNumber]);

  return {
    inventoryContributions:
      inventoryContributionsResponse?.contributions ?? null,
    error,
    isPending,
    increasePage,
    increasePageDisabled,
    decreasePage,
    decreasePageDisabled,
  };
}
