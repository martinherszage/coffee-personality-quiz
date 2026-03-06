'use client';

import { Question } from '../data/quizData';

interface QuizQuestionProps {
  question: Question;
  currentQuestionIndex: number;
  totalQuestions: number;
  onAnswer: (personalityType: string) => void;
}

export default function QuizQuestion({
  question,
  currentQuestionIndex,
  totalQuestions,
  onAnswer
}: QuizQuestionProps) {
  return (
    <div className="w-full max-w-xl mx-auto">
      {/* Simple Progress Dots */}
      <div className="mb-12 flex justify-center gap-2">
        {Array.from({ length: totalQuestions }).map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index <= currentQuestionIndex
                ? 'bg-coffee-dark'
                : 'bg-beige-dark'
            }`}
          />
        ))}
      </div>

      {/* Question */}
      <h2 className="text-2xl text-coffee-dark mb-12 text-center font-normal">
        {question.question}
      </h2>

      {/* Answer Options - Minimal */}
      <div className="space-y-3">
        {question.answers.map((answer, index) => (
          <button
            key={index}
            onClick={() => onAnswer(answer.personality)}
            className="w-full flex items-center gap-3 p-4 bg-transparent border border-beige-dark rounded-lg text-left transition-all duration-200 hover:border-coffee-medium hover:bg-warm-white"
          >
            <span className="text-lg flex-shrink-0">{answer.icon}</span>
            <span className="text-base text-coffee-dark">{answer.text}</span>
          </button>
        ))}
      </div>

      {/* Minimal Counter */}
      <p className="text-center text-coffee-medium text-xs mt-12 opacity-50">
        {currentQuestionIndex + 1} / {totalQuestions}
      </p>
    </div>
  );
}
