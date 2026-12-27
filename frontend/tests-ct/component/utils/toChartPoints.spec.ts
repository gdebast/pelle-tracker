import { expect, test } from "@playwright/experimental-ct-react";
import { toChartPoints } from "../../../src/components/utils/toChartPoints";

test("sorts by date and extends the last value up to today", () => {
  const points = toChartPoints(
    {
      points: [
        { date: "2026-02-01", inventory: 10 },
        { date: "2026-01-01", inventory: 30 },
      ],
    },
    new Date("2026-03-01T12:00:00Z"),
  );

  expect(points.map((p) => p.bags)).toEqual([30, 10, 10]);
  expect(points[2].t).toBe(Date.parse("2026-03-01"));
});

test("does not add a point when the last record is today", () => {
  const points = toChartPoints(
    {
      points: [{ date: "2026-03-01", inventory: 10 }],
    },
    new Date("2026-03-01T08:00:00Z"),
  );
  expect(points).toHaveLength(1);
});
