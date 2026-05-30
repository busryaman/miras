import { ChoicesGrid } from "./ChoicesGrid.jsx";
import { LoreText } from "./LoreText.jsx";
import { QuestionBlock } from "./QuestionBlock.jsx";

export function LetterInterface({
  question,
  selectedChoiceId,
  isLastQuestion,
  onSelectChoice,
  onNextQuestion
}) {
  return (
    <section className="letter-interface" aria-label="Ahmet'in mektubu">
      <div className="wax-seal" aria-hidden="true" />
      <LoreText text={question.lore} />
      <QuestionBlock text={question.question} />
      <ChoicesGrid
        options={question.options}
        selectedChoiceId={selectedChoiceId}
        onSelectChoice={onSelectChoice}
      />
      <div className="letter-footer">
        <span>{selectedChoiceId ? "Karar mühürlendi" : "Bir seçim yap"}</span>
        <button
          className="next-button"
          type="button"
          disabled={!selectedChoiceId || isLastQuestion}
          onClick={onNextQuestion}
        >
          Sonraki
        </button>
      </div>
    </section>
  );
}
