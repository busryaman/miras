export function OptionButton({ option, isSelected, onSelectChoice }) {
  return (
    <button
      className={`option-button${isSelected ? " selected" : ""}`}
      type="button"
      onClick={() => onSelectChoice(option)}
    >
      <span>{option.label}</span>
      <small>{option.reward > 0 ? "+" : ""}{option.reward} TL</small>
    </button>
  );
}
