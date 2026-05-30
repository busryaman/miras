import { OptionButton } from "./OptionButton.jsx";

export function ChoicesGrid({ options, selectedChoiceId, onSelectChoice }) {
  return (
    <div className="choices-grid">
      {options.map((option) => (
        <OptionButton
          key={option.id}
          option={option}
          isSelected={selectedChoiceId === option.id}
          onSelectChoice={onSelectChoice}
        />
      ))}
    </div>
  );
}
