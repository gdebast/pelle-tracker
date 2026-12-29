import { useDeleteInventoryContribution } from "../hooks/hooks";
import { useGetInventoryContributions } from "../hooks/useGetInventoryContributions";
import { InventoryContributionPagingControl } from "./InventoryContributionPagingControl";
import { InventoryContributionTable } from "./InventoryContributionTable";

export function InventoryContributionPagedTable() {
  const {
    inventoryContributions,
    error,
    isPending,
    increasePage,
    increasePageDisabled,
    decreasePage,
    decreasePageDisabled,
  } = useGetInventoryContributions();

  const remove = useDeleteInventoryContribution();

  return (
    <>
      {isPending && <p>Loading inventory contributions...</p>}
      {error && (
        <p role="alert">
          Could not load inventory contributions: {error.message}
        </p>
      )}
      {inventoryContributions && (
        <InventoryContributionTable
          records={inventoryContributions}
          onDelete={(id) => remove.mutate(id)}
        />
      )}
      <InventoryContributionPagingControl
        increasePage={increasePage}
        increasePageDisabled={increasePageDisabled}
        decreasePage={decreasePage}
        decreasePageDisabled={decreasePageDisabled}
      />
    </>
  );
}
