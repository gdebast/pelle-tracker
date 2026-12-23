import type { InventoryContributionsResponse } from "../api";
import { formatDate } from "./utils/formatDate";
import { toTime } from "./utils/toTime";

type Props = {
  records: InventoryContributionsResponse[];
  onDelete: (id: number) => void;
};

export function InventoryContributionTable({ records, onDelete }: Props) {
  // Newest first. [...records] copies the array: sort() mutates, and props must not be mutated.
  const rows = [...records].sort(
    (a, b) => b.date.localeCompare(a.date) || b.id - a.id,
  );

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
