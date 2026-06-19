/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Question {
  q: string;
  a: string;
  options: string[];
  hint?: string;
}

export interface Lesson {
  title: string;
  description: string;
  iconName: "quran" | "moon" | "belief" | "prophet" | "rights" | "story";
  questions: Question[];
  badgeName: string;
  color: string; // Tailwind color class for style customization
  accentColor: string;
}

export interface UserProfile {
  name: string;
  avatar: string;
  stars: number;
  completedLessons: number[]; // Lesson indices
  currentLessonIndex: number | null;
  currentQuestionIndex: number;
  answersHistory: Record<string, boolean>; // key like "lessonId-questionId" -> correct/wrong
}

export interface SoundSettings {
  muted: boolean;
}
