import { NewInventoryContributionForm } from "./components/NewInventoryContributionForm";
import { InventoryContributionTable } from "./components/InventoryContributionTable";
import { InventoryChart } from "./components/InventoryChart";
import {
  useCreateInventoryContribution,
  useDeleteInventoryContribution,
  useInventoryContributions,
  useInventory,
} from "./hooks/hooks";
import { ImportInventoryContributionInput } from "./components/ImportInventoryContributionInput";
import { useCreateInventoryContributions } from "./hooks/useCreateInventoryContributions";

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
  const creates = useCreateInventoryContributions();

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
      <ImportInventoryContributionInput
        onFileSelected={creates.importInventoryContributions}
        disable={creates.isImportPending}
      />
      {creates.errors && (
        <>
          <p role="alert">Error while importing</p>
          <ul>
            {creates.errors.map((err) => (
              <li>{err}</li>
            ))}
          </ul>
        </>
      )}
      {inventoryContributions && (
        <InventoryContributionTable
          records={inventoryContributions.contributions}
          onDelete={(id) => remove.mutate(id)}
        />
      )}
    </main>
  );
}
