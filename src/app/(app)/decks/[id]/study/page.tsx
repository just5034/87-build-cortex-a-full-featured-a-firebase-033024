"use client";

import { useState, useEffect, useMemo } from 'react';
import { notFound, useParams } from 'next/navigation';
import { MOCK_DECKS } from '@/lib/data';
import type { Card as CardType, Deck, StudyStatus } from '@/types';
import { Flashcard } from '@/components/flashcard';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, XCircle } from 'lucide-react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';

// Simple SM-2 like logic
const calculateNextReview = (card: CardType, status: StudyStatus): CardType => {
    let { repetitions, easeFactor, interval } = card;
    const now = new Date();

    if (status === 'again') {
        repetitions = 0;
        interval = 1;
    } else {
        repetitions += 1;
        if (repetitions === 1) {
            interval = 1;
        } else if (repetitions === 2) {
            interval = 6;
        } else {
            interval = Math.round(interval * easeFactor);
        }

        if (status === 'hard') {
            easeFactor = Math.max(1.3, easeFactor - 0.15);
        } else if (status === 'easy') {
            easeFactor += 0.15;
        }
    }
    
    const nextReview = new Date(new Date().setDate(new Date().getDate() + interval));

    return { ...card, repetitions, easeFactor, interval, nextReview };
};

export default function StudyPage() {
    const params = useParams();
    const [deck, setDeck] = useState<Deck | null>(null);
    const [cards, setCards] = useState<CardType[]>([]);
    const [sessionQueue, setSessionQueue] = useState<CardType[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    
    useEffect(() => {
        const foundDeck = MOCK_DECKS.find(d => d.id === params.id);
        if (foundDeck) {
            setDeck(foundDeck);
            // Simulate fetching cards due for review
            const dueCards = foundDeck.cards.filter(c => c.nextReview <= new Date()).slice(0, 10);
            setCards(foundDeck.cards);
            setSessionQueue(dueCards.length > 0 ? dueCards : foundDeck.cards.slice(0,10));
        } else {
            notFound();
        }
    }, [params.id]);

    const currentCard = useMemo(() => {
        if (sessionQueue.length === 0 || currentIndex >= sessionQueue.length) return null;
        return sessionQueue[currentIndex];
    }, [sessionQueue, currentIndex]);

    const handleFlip = () => {
        if(currentCard) setIsFlipped(!isFlipped);
    };

    const handleFeedback = (status: StudyStatus) => {
        if (!currentCard) return;

        const updatedCard = calculateNextReview(currentCard, status);
        
        // In a real app, you'd send this update to the server.
        const updatedCards = cards.map(c => c.id === updatedCard.id ? updatedCard : c);
        setCards(updatedCards);
        
        // Move to next card
        setCurrentIndex(currentIndex + 1);
        setIsFlipped(false);
    };

    if (!deck) {
        return <div className="flex items-center justify-center h-full">Loading...</div>;
    }
    
    const progress = sessionQueue.length > 0 ? ((currentIndex) / sessionQueue.length) * 100 : 0;
    
    return (
        <div className="flex flex-col h-[calc(100vh-100px)] max-w-3xl mx-auto">
            <header className="flex items-center justify-between mb-4">
                <Button variant="ghost" size="sm" asChild>
                    <Link href={`/decks/${deck.id}`}>
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Deck
                    </Link>
                </Button>
                <div className="text-sm text-muted-foreground">{Math.min(currentIndex + 1, sessionQueue.length)} / {sessionQueue.length}</div>
            </header>

            <Progress value={progress} className="mb-8" />
            
            <div className="flex-grow flex items-center justify-center [perspective:1000px]">
                {currentCard ? (
                    <Flashcard
                        front={currentCard.front}
                        back={currentCard.back}
                        isFlipped={isFlipped}
                        onFlip={handleFlip}
                    />
                ) : (
                    <Card className="flex flex-col items-center justify-center text-center p-12 h-80">
                        <XCircle className="w-16 h-16 text-muted-foreground mb-4" />
                        <h2 className="text-2xl font-bold">All Done!</h2>
                        <p className="text-muted-foreground mt-2">You've reviewed all due cards for this deck.</p>
                        <Button className="mt-6" asChild>
                            <Link href={`/decks/${deck.id}`}>Return to Deck</Link>
                        </Button>
                    </Card>
                )}
            </div>

            {isFlipped && currentCard && (
                <footer className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 animate-in fade-in duration-500">
                    <Button variant="destructive" onClick={() => handleFeedback('again')}>Again</Button>
                    <Button variant="secondary" onClick={() => handleFeedback('hard')}>Hard</Button>
                    <Button variant="outline" onClick={() => handleFeedback('good')}>Good</Button>
                    <Button variant="default" onClick={() => handleFeedback('easy')}>Easy</Button>
                </footer>
            )}
        </div>
    );
}
