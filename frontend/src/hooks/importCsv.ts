import Papa from "papaparse";
import type { InventoryContributionRequest } from "../api";

export function importCsv(
  file: File,
  onSuccess: (contributions: InventoryContributionRequest[]) => void,
  onFailure: (errors: Papa.ParseError[]) => void,
) {
  Papa.parse<InventoryContributionRequest>(file, {
    header: true,
    skipEmptyLines: true,
    complete: ({ data, errors }) => {
      if (errors.length) {
        onFailure(errors);
        return;
      }
      onSuccess(data);
    },
  });
}
