import type { InventoryResponse } from "../../api";
import { toTime } from "./toTime";

type ChartPoint = { t: number; bags: number };
/**
 * Converts records to chart points sorted by time. Inventory stays constant
 * between two records, so we append a last point at `today` with the last value:
 * the step line then continues up to today.
 */
export function toChartPoints(
  inventory: InventoryResponse,
  today: Date = new Date(),
): ChartPoint[] {
  const points = inventory.points
    .map((r) => ({ t: toTime(r.date), bags: r.inventory }))
    .sort((a, b) => a.t - b.t);

  const last = points.at(-1);
  const todayT = toTime(today.toISOString().slice(0, 10));
  if (last && last.t < todayT) points.push({ t: todayT, bags: last.bags });
  return points;
}
