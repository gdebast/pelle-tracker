import { NewInventoryContributionForm } from "./components/NewInventoryContributionForm";
import { InventoryChart } from "./components/InventoryChart";
import { useCreateInventoryContribution, useInventory } from "./hooks/hooks";
import { ImportInventoryContributionInput } from "./components/ImportInventoryContributionInput/ImportInventoryContributionInput";
import { useCreateInventoryContributions } from "./hooks/useCreateInventoryContributions";
import { InventoryContributionPagedTable } from "./components/InventoryContributionPagedTable";

export default function App() {
  const {
    data: inventory,
    isPending: isInventoryPending,
    error: inventoryError,
  } = useInventory();
  const create = useCreateInventoryContribution();
  const creates = useCreateInventoryContributions();

  return (
    <main>
      <h1>Pellet inventory</h1>
      {isInventoryPending && <p>Loading inventory...</p>}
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
      <InventoryContributionPagedTable />
    </main>
  );
}
