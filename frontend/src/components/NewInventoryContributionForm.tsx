import { useState, type SubmitEvent } from "react";
import type { InventoryContributionRequest } from "../api";

type Props = {
  onSubmit: (record: InventoryContributionRequest) => void | Promise<unknown>;
  disabled?: boolean;
};

const todayIso = () => new Date().toISOString().slice(0, 10);

export function NewInventoryContributionForm({ onSubmit, disabled }: Props) {
  const [date, setDate] = useState(todayIso());
  const [bags, setBags] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(submitEvent: SubmitEvent) {
    submitEvent.preventDefault();
    const value = Number(bags);
    if (bags.trim() === "" || Number.isNaN(value) || value === 0) {
      setError("Enter a positive or negative number of bags.");
      return;
    }
    if (!date) {
      setError("Pick a date.");
      return;
    }
    setError(null);
    await onSubmit({ date, quantity: value });
    setBags("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Date
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </label>
      <label>
        Bags
        <input
          type="number"
          step="1"
          value={bags}
          onChange={(e) => setBags(e.target.value)}
        />
      </label>
      <button type="submit" disabled={disabled}>
        Add record
      </button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
