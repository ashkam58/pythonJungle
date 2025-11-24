export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Challenge {
  description: string;
  starterCode: string;
  expectedOutputDescription: string;
}

export interface Lesson {
  id: string;
  title: string;
  content: string; // Markdown or HTML string
  image?: string;
  imageAlt?: string;
  challenge?: Challenge;
  difficultyChallenges?: {
    [key in Difficulty]?: Challenge;
  };
  quiz?: {
    question: string;
    options: string[];
    correctAnswer: number; // Index
  };
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface UserProgress {
  completedLessons: string[]; // Set of Lesson IDs
  xp: number;
}
