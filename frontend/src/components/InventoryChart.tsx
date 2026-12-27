import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { InventoryResponse } from "../api";
import { formatDate } from "./utils/formatDate";
import { toChartPoints } from "./utils/toChartPoints";

type Props = { inventory: InventoryResponse };

export function InventoryChart({ inventory }: Props) {
  if (inventory.points.length === 0) {
    return (
      <p aria-label="no data">No records yet. Add your first one below.</p>
    );
  }

  const data = toChartPoints(inventory);

  return (
    <div
      role="img"
      aria-label="Pellet stock over time"
      style={{ width: "100%", height: 320 }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 10, right: 20, bottom: 10, left: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="t"
            type="number"
            scale="time"
            domain={["dataMin", "dataMax"]}
            tickFormatter={formatDate}
          />
          <YAxis
            allowDecimals={false}
            label={{ value: "Bags", angle: -90, position: "insideLeft" }}
          />
          <Tooltip labelFormatter={(t) => formatDate(Number(t))} />
          <Line
            type="stepAfter"
            dataKey="bags"
            name="Bags"
            stroke="#c2410c"
            strokeWidth={2}
            dot
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
