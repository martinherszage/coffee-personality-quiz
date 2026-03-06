import { PersonalityType, personalityResults } from '../data/quizData';

export interface QuizResults {
  primary: {
    type: PersonalityType;
    count: number;
  };
  secondary?: {
    type: PersonalityType;
    count: number;
  };
}

export function calculateResults(answers: PersonalityType[]): QuizResults {
  // Count occurrences of each personality type
  const counts: Record<PersonalityType, number> = {
    'bold-adventurer': 0,
    'social-butterfly': 0,
    'indulgent-treat': 0,
    'sweet-enthusiast': 0
  };

  answers.forEach(answer => {
    counts[answer]++;
  });

  // Sort personality types by count (descending)
  const sorted = (Object.entries(counts) as [PersonalityType, number][])
    .sort((a, b) => b[1] - a[1]);

  const primary = {
    type: sorted[0][0],
    count: sorted[0][1]
  };

  // Check if there's a close secondary (within 1 answer difference)
  const secondary = sorted[1][1] > 0 && (primary.count - sorted[1][1] <= 1)
    ? {
        type: sorted[1][0],
        count: sorted[1][1]
      }
    : undefined;

  return { primary, secondary };
}
