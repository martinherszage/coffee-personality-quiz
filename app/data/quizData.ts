export type PersonalityType = 'bold-adventurer' | 'social-butterfly' | 'indulgent-treat' | 'sweet-enthusiast';

export interface Answer {
  text: string;
  icon: string;
  personality: PersonalityType;
}

export interface Question {
  id: number;
  question: string;
  answers: Answer[];
}

export interface PersonalityResult {
  id: PersonalityType;
  name: string;
  coffee: string;
  tagline: string;
  description: string;
}

export const questions: Question[] = [
  {
    id: 1,
    question: "How do you start your morning?",
    answers: [
      { text: "Jump out of bed ready to conquer", icon: "⚡", personality: "bold-adventurer" },
      { text: "Check messages from friends first", icon: "💬", personality: "social-butterfly" },
      { text: "Hit snooze and savor the coziness", icon: "😴", personality: "indulgent-treat" },
      { text: "Slowly ease into the day", icon: "☀️", personality: "sweet-enthusiast" }
    ]
  },
  {
    id: 2,
    question: "Your ideal Saturday looks like:",
    answers: [
      { text: "Trying something new and exciting", icon: "🎢", personality: "bold-adventurer" },
      { text: "Brunch with friends", icon: "🥐", personality: "social-butterfly" },
      { text: "Cozy at home with a good book", icon: "📚", personality: "indulgent-treat" },
      { text: "A relaxing walk in nature", icon: "🌳", personality: "sweet-enthusiast" }
    ]
  },
  {
    id: 3,
    question: "When ordering at a new coffee shop, you:",
    answers: [
      { text: "Ask for their boldest roast", icon: "💪", personality: "bold-adventurer" },
      { text: "Get what your friend recommends", icon: "👥", personality: "social-butterfly" },
      { text: "Choose something rich and indulgent", icon: "🍫", personality: "indulgent-treat" },
      { text: "Pick something smooth and sweet", icon: "🍯", personality: "sweet-enthusiast" }
    ]
  },
  {
    id: 4,
    question: "Your coffee break is for:",
    answers: [
      { text: "A quick energy boost to keep going", icon: "🚀", personality: "bold-adventurer" },
      { text: "Catching up with coworkers", icon: "☕", personality: "social-butterfly" },
      { text: "A moment to treat yourself", icon: "✨", personality: "indulgent-treat" },
      { text: "A peaceful pause in your day", icon: "🌸", personality: "sweet-enthusiast" }
    ]
  },
  {
    id: 5,
    question: "People describe you as:",
    answers: [
      { text: "Energetic and fearless", icon: "🔥", personality: "bold-adventurer" },
      { text: "Friendly and outgoing", icon: "🌟", personality: "social-butterfly" },
      { text: "Warm and nurturing", icon: "💝", personality: "indulgent-treat" },
      { text: "Calm and easygoing", icon: "🌊", personality: "sweet-enthusiast" }
    ]
  }
];

export const personalityResults: Record<PersonalityType, PersonalityResult> = {
  'bold-adventurer': {
    id: 'bold-adventurer',
    name: 'The Bold Adventurer',
    coffee: 'Double Shot Espresso',
    tagline: 'You live life at full strength',
    description: 'You crave intensity and aren\'t afraid to take risks. Your coffee should match your energy—bold, powerful, and unapologetic.'
  },
  'social-butterfly': {
    id: 'social-butterfly',
    name: 'The Social Butterfly',
    coffee: 'Caramel Macchiato',
    tagline: 'You make every moment sweeter',
    description: 'You thrive on connection and bring people together. Your coffee is as inviting and delightful as you are—perfect for sharing moments with friends.'
  },
  'indulgent-treat': {
    id: 'indulgent-treat',
    name: 'The Indulgent Treat',
    coffee: 'Mocha with Whipped Cream',
    tagline: 'You know how to savor the good things',
    description: 'You appreciate the finer things and believe life should be enjoyed. Your coffee is rich, decadent, and always worth the extra indulgence.'
  },
  'sweet-enthusiast': {
    id: 'sweet-enthusiast',
    name: 'The Sweet Enthusiast',
    coffee: 'Vanilla Latte',
    tagline: 'You find joy in simple pleasures',
    description: 'You bring warmth and comfort wherever you go. Your coffee is smooth, approachable, and always hits the spot—just like you.'
  }
};
