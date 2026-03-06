'use client';

import { useState } from 'react';
import QuizQuestion from './components/QuizQuestion';
import Results from './components/Results';
import { questions } from './data/quizData';
import { calculateResults, QuizResults } from './utils/calculateResults';
import { PersonalityType } from './data/quizData';

export default function Home() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<PersonalityType[]>([]);
  const [quizComplete, setQuizComplete] = useState(false);
  const [results, setResults] = useState<QuizResults | null>(null);

  const handleAnswer = (personalityType: string) => {
    const newAnswers = [...answers, personalityType as PersonalityType];
    setAnswers(newAnswers);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      const calculatedResults = calculateResults(newAnswers);
      setResults(calculatedResults);
      setQuizComplete(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setQuizComplete(false);
    setResults(null);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-warm-white py-16 px-6">
      <div className="w-full">
        {!quizComplete ? (
          <div>
            {/* Minimal Header */}
            <div className="text-center mb-16">
              <h1 className="text-2xl font-normal text-coffee-dark mb-2">
                Coffee Personality Quiz
              </h1>
              <p className="text-sm text-coffee-medium opacity-60">
                Discover your coffee identity
              </p>
            </div>

            <QuizQuestion
              question={questions[currentQuestionIndex]}
              currentQuestionIndex={currentQuestionIndex}
              totalQuestions={questions.length}
              onAnswer={handleAnswer}
            />
          </div>
        ) : (
          results && <Results results={results} onRestart={handleRestart} />
        )}
      </div>
    </div>
  );
}
