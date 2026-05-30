import { useMemo, useState } from "react";
import { questions } from "./data/questions.js";
import { DeskScene } from "./components/DeskScene.jsx";

export default function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [balance, setBalance] = useState(0);
  const [selectedChoices, setSelectedChoices] = useState({});

  const currentQuestion = questions[currentQuestionIndex];
  const selectedChoiceId = selectedChoices[currentQuestion.id] ?? null;

  const progressLabel = useMemo(
    () => `${currentQuestionIndex + 1}/${questions.length}`,
    [currentQuestionIndex]
  );

  function handleSelectChoice(choice) {
    const previousChoiceId = selectedChoices[currentQuestion.id];
    const previousChoice = currentQuestion.options.find(
      (option) => option.id === previousChoiceId
    );

    setSelectedChoices((choices) => ({
      ...choices,
      [currentQuestion.id]: choice.id
    }));

    setBalance((money) => money - (previousChoice?.reward ?? 0) + choice.reward);
  }

  function handleNextQuestion() {
    setCurrentQuestionIndex((index) =>
      Math.min(index + 1, questions.length - 1)
    );
  }

  function handlePreviousQuestion() {
    setCurrentQuestionIndex((index) => Math.max(index - 1, 0));
  }

  return (
    <DeskScene
      balance={balance}
      currentQuestion={currentQuestion}
      progressLabel={progressLabel}
      selectedChoiceId={selectedChoiceId}
      isFirstQuestion={currentQuestionIndex === 0}
      isLastQuestion={currentQuestionIndex === questions.length - 1}
      onSelectChoice={handleSelectChoice}
      onNextQuestion={handleNextQuestion}
      onPreviousQuestion={handlePreviousQuestion}
    />
  );
}
