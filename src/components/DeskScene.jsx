import { BottomControls } from "./layout/BottomControls.jsx";
import { TopBar } from "./layout/TopBar.jsx";
import { LetterInterface } from "./letter/LetterInterface.jsx";

export function DeskScene({
  balance,
  currentQuestion,
  progressLabel,
  selectedChoiceId,
  isFirstQuestion,
  isLastQuestion,
  onSelectChoice,
  onNextQuestion,
  onPreviousQuestion
}) {
  return (
    <main className="desk-scene">
      <div className="table-grain" />
      <TopBar balance={balance} progressLabel={progressLabel} />
      <LetterInterface
        question={currentQuestion}
        selectedChoiceId={selectedChoiceId}
        isLastQuestion={isLastQuestion}
        onSelectChoice={onSelectChoice}
        onNextQuestion={onNextQuestion}
      />
      <BottomControls
        isFirstQuestion={isFirstQuestion}
        onPreviousQuestion={onPreviousQuestion}
      />
    </main>
  );
}
