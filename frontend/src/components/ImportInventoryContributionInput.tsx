type Props = {
  onFileSelected: (file: File) => void;
  disable: boolean;
};

export function ImportInventoryContributionInput({
  onFileSelected,
  disable,
}: Props) {
  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    onFileSelected(file);
    event.target.value = "";
  }

  return (
    <input
      type="file"
      onChange={handleChange}
      disabled={disable}
      accept=".csv"
    />
  );
}
