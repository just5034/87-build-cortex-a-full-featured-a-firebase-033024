import type { Deck, Card } from '@/types';

const now = new Date();

const createCards = (count: number, topic: string): Card[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: `${topic.toLowerCase()}-card-${i + 1}`,
    front: `Question ${i + 1} for ${topic}`,
    back: `Answer ${i + 1} for ${topic}`,
    nextReview: new Date(now.getTime() + i * 1000 * 60 * 60 * 24),
    interval: 1,
    easeFactor: 2.5,
    repetitions: 0,
  }));
};

export const MOCK_DECKS: Deck[] = [
  {
    id: '1',
    title: 'JavaScript Fundamentals',
    description: 'Master the core concepts of JavaScript, from variables to async/await.',
    cards: createCards(25, 'JavaScript'),
    isPublic: true,
    author: 'Jane Doe',
    coverImage: 'https://picsum.photos/600/400?random=1',
    // data-ai-hint added in component
  },
  {
    id: '2',
    title: 'React Hooks',
    description: 'An in-depth look at useState, useEffect, useContext, and custom hooks.',
    cards: createCards(15, 'React'),
    isPublic: true,
    author: 'John Smith',
    coverImage: 'https://picsum.photos/600/400?random=2',
    // data-ai-hint added in component
  },
  {
    id: '3',
    title: 'CSS Grid & Flexbox',
    description: 'Become a layout wizard with modern CSS.',
    cards: createCards(30, 'CSS'),
    isPublic: true,
    author: 'AI Genius',
    coverImage: 'https://picsum.photos/600/400?random=3',
    // data-ai-hint added in component
  },
  {
    id: '4',
    title: 'History of Ancient Rome',
    description: 'From the founding of the city to the fall of the Western Empire.',
    cards: createCards(50, 'History'),
    isPublic: true,
    author: 'HistoryBuff',
    coverImage: 'https://picsum.photos/600/400?random=4',
    // data-ai-hint added in component
  },
  {
    id: '5',
    title: 'My Private Chemistry Notes',
    description: 'A collection of personal notes on organic chemistry.',
    cards: createCards(10, 'Chemistry'),
    isPublic: false,
    author: 'Current User',
    coverImage: 'https://picsum.photos/600/400?random=5',
    // data-ai-hint added in component
  },
];

export const getDecks = async (): Promise<Deck[]> => {
  // Simulate API call
  return Promise.resolve(MOCK_DECKS);
};

export const getDeckById = async (id: string): Promise<Deck | undefined> => {
  // Simulate API call
  return Promise.resolve(MOCK_DECKS.find(deck => deck.id === id));
};
