import type { InventoryContributionResponse } from "../api";
import { formatDate } from "./utils/formatDate";
import { toTime } from "./utils/toTime";

type Props = {
  records: InventoryContributionResponse[];
  onDelete: (id: number) => void;
};

export function InventoryContributionTable({ records, onDelete }: Props) {
  // [...records] copies the array. props must not be mutated.
  const rows = [...records];

  return (
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Bags</th>
          <th />
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.id}>
            <td>{formatDate(toTime(r.date))}</td>
            <td>{r.quantity}</td>
            <td>
              <button
                onClick={() => onDelete(r.id)}
                aria-label={`Delete record of ${r.date}`}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
