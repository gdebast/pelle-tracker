import { NewInventoryContributionForm } from "./components/NewInventoryContributionForm";
import { InventoryContributionTable } from "./components/InventoryContributionTable";
import { InventoryChart } from "./components/InventoryChart";
import {
  useCreateInventoryContribution,
  useDeleteInventoryContribution,
  useInventoryContributions,
  useInventory,
} from "./hooks";

export default function App() {
  const {
    data: inventoryContributions,
    isPending: isInventoryContributionPending,
    error: inventoryContributionError,
  } = useInventoryContributions();
  const {
    data: inventory,
    isPending: isInventoryPending,
    error: inventoryError,
  } = useInventory();
  const create = useCreateInventoryContribution();
  const remove = useDeleteInventoryContribution();

  console.log("inventory", inventory);
  console.log("inventoryContributions", inventoryContributions);

  return (
    <main>
      <h1>Pellet inventory</h1>
      {(isInventoryContributionPending || isInventoryPending) && (
        <p>Loading...</p>
      )}
      {inventoryContributionError && (
        <p role="alert">
          Could not load inventory contributions:{" "}
          {inventoryContributionError.message}
        </p>
      )}
      {inventoryError && (
        <p role="alert">Could not load inventory: {inventoryError.message}</p>
      )}
      {inventory && <InventoryChart inventory={inventory} />}
      <NewInventoryContributionForm
        onSubmit={(r) => create.mutateAsync(r)}
        disabled={create.isPending}
      />
      {create.error && (
        <p role="alert">Could not save: {create.error.message}</p>
      )}
      {inventoryContributions && (
        <InventoryContributionTable
          records={inventoryContributions}
          onDelete={(id) => remove.mutate(id)}
        />
      )}
    </main>
  );
}
