export interface Card {
  id: string;
  front: string;
  back: string;
  // SRS data
  nextReview: Date;
  interval: number; // in days
  easeFactor: number; // SM-2 ease factor
  repetitions: number;
}

export interface Deck {
  id: string;
  title: string;
  description: string;
  cards: Card[];
  isPublic: boolean;
  author: string;
  coverImage?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export type StudyStatus = 'again' | 'hard' | 'good' | 'easy';
