'use client';

import { useState } from 'react';
import { questions, hitungReadiness, formatReadinessOutput } from '@/lib/readiness';

interface ReadinessFormProps {
  onResult: (formattedOutput: string) => void;
  onQuestionAsked: (question: string, options: string[]) => void;
}

export function ReadinessForm({ onResult, onQuestionAsked }: ReadinessFormProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  function handleAnswer(optionIndex: number) {
    const question = questions[currentIndex];
    const score = question.scores[optionIndex];
    const newAnswers = { ...answers, [question.id]: score };
    setAnswers(newAnswers);

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
      const nextQ = questions[currentIndex + 1];
      onQuestionAsked(nextQ.text, nextQ.options);
    } else {
      // Done — calculate result
      const result = hitungReadiness(newAnswers);
      onResult(formatReadinessOutput(result));
    }
  }

  // This component is not rendered as UI — it's used to drive the flow programmatically
  // Expose a way to answer the current question
  void handleAnswer;
  void answers;
  void onQuestionAsked;

  return null;
}

// Export the questions for use in the chat page
export { questions, hitungReadiness, formatReadinessOutput };
