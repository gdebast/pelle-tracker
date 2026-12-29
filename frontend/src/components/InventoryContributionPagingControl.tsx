type InventoryContributionPagingControlProps = {
  increasePage: () => void;
  increasePageDisabled: boolean;
  decreasePage: () => void;
  decreasePageDisabled: boolean;
};

export function InventoryContributionPagingControl({
  increasePage,
  increasePageDisabled,
  decreasePage,
  decreasePageDisabled,
}: InventoryContributionPagingControlProps) {
  return (
    <div>
      <button
        disabled={decreasePageDisabled}
        onClick={decreasePage}
        aria-label="decrease page"
      >
        {"<"}
      </button>
      <button
        disabled={increasePageDisabled}
        onClick={increasePage}
        aria-label="increase page"
      >
        {">"}
      </button>
    </div>
  );
}
