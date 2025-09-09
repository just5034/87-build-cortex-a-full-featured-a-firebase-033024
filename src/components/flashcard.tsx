"use client";

import { Card, CardContent } from '@/components/ui/card';

interface FlashcardProps {
  front: React.ReactNode;
  back: React.ReactNode;
  isFlipped: boolean;
  onFlip: () => void;
}

export function Flashcard({ front, back, isFlipped, onFlip }: FlashcardProps) {
  return (
    <div
      className="w-full h-full aspect-[3/2] [transform-style:preserve-3d] transition-transform duration-500 cursor-pointer"
      style={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
      onClick={onFlip}
    >
      <Card className="absolute w-full h-full [backface-visibility:hidden] flex items-center justify-center p-6">
        <CardContent className="text-center">
          <p className="text-2xl md:text-3xl font-semibold">{front}</p>
        </CardContent>
      </Card>
      <Card
        className="absolute w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] flex items-center justify-center p-6 bg-accent text-accent-foreground"
      >
        <CardContent className="text-center">
          <p className="text-2xl md:text-3xl font-semibold">{back}</p>
        </CardContent>
      </Card>
    </div>
  );
}
