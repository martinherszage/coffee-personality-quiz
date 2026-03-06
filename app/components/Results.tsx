'use client';

import { personalityResults } from '../data/quizData';
import { QuizResults } from '../utils/calculateResults';

interface ResultsProps {
  results: QuizResults;
  onRestart: () => void;
}

export default function Results({ results, onRestart }: ResultsProps) {
  const primaryResult = personalityResults[results.primary.type];
  const secondaryResult = results.secondary
    ? personalityResults[results.secondary.type]
    : null;

  return (
    <div className="w-full max-w-xl mx-auto text-center">
      {/* Simple Icon */}
      <div className="text-4xl mb-8">☕</div>

      {/* Primary Result */}
      <h2 className="text-3xl font-normal text-coffee-dark mb-3">
        {primaryResult.name}
      </h2>

      <p className="text-lg text-coffee-medium mb-8 opacity-80">
        {primaryResult.tagline}
      </p>

      <p className="text-base text-coffee-dark leading-relaxed mb-8 max-w-md mx-auto">
        {primaryResult.description}
      </p>

      {/* Coffee Recommendation */}
      <div className="mb-8 py-6 border-y border-beige-dark">
        <p className="text-xs text-coffee-medium uppercase tracking-wider mb-2 opacity-60">
          Your Perfect Match
        </p>
        <p className="text-xl text-coffee-dark font-medium">
          {primaryResult.coffee}
        </p>
      </div>

      {/* Secondary Result - Minimal */}
      {secondaryResult && (
        <p className="text-sm text-coffee-medium mb-8 opacity-70">
          You also have a touch of {secondaryResult.name}
        </p>
      )}

      {/* Simple Restart Button */}
      <button
        onClick={onRestart}
        className="text-coffee-dark px-6 py-3 border border-coffee-dark rounded-lg text-sm transition-all duration-200 hover:bg-coffee-dark hover:text-warm-white"
      >
        Retake Quiz
      </button>

      {/* Minimal Branding */}
      <p className="text-coffee-medium text-xs mt-12 opacity-50">
        Basecamp Coffee
      </p>
    </div>
  );
}
