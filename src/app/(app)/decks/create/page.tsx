"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  generateFlashcards,
  GenerateFlashcardsOutput,
} from "@/ai/flows/generate-flashcards-from-topic";
import { Loader2, Wand2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

type Flashcard = GenerateFlashcardsOutput["flashcards"][0];

export default function CreateDeckPage() {
  const [topic, setTopic] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [generatedCards, setGeneratedCards] = useState<Flashcard[]>([]);
  const { toast } = useToast();
  const router = useRouter();

  const handleGenerate = async () => {
    if (!topic) {
      toast({
        title: "Topic is required",
        description: "Please enter a topic to generate flashcards.",
        variant: "destructive",
      });
      return;
    }
    setIsLoading(true);
    setGeneratedCards([]);
    try {
      const result = await generateFlashcards({ topic });
      setGeneratedCards(result.flashcards);
      toast({
        title: "Flashcards Generated!",
        description: `${result.flashcards.length} cards were created for "${topic}".`,
      });
    } catch (error) {
      console.error(error);
      toast({
        title: "Generation Failed",
        description: "Could not generate flashcards. Please try again.",
        variant: "destructive",
      });
    }
    setIsLoading(false);
  };

  const handleCreateDeck = () => {
    // In a real app, you would save the deck here.
    toast({
      title: "Deck Created!",
      description: "Your new deck has been saved.",
    });
    router.push("/dashboard");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Create a New Deck</h1>
        <p className="text-muted-foreground">
          Fill in the details and optionally use AI to generate cards.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Deck Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" placeholder="e.g., JavaScript Fundamentals" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="A brief description of your deck."
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>AI Card Generation</CardTitle>
          <CardDescription>
            Enter a topic and let our AI create flashcards for you.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="topic">Topic</Label>
            <div className="flex gap-2">
              <Input
                id="topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., React Hooks, The Renaissance"
              />
              <Button onClick={handleGenerate} disabled={isLoading}>
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="mr-2 h-4 w-4" />
                )}
                Generate
              </Button>
            </div>
          </div>
          {isLoading && (
            <div className="text-center p-8">
              <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
              <p className="mt-4 text-muted-foreground">
                Generating cards... this may take a moment.
              </p>
            </div>
          )}
          {generatedCards.length > 0 && (
            <div className="space-y-4 pt-4">
              <h3 className="text-lg font-medium">
                Generated Cards ({generatedCards.length})
              </h3>
              <div className="max-h-96 overflow-y-auto space-y-2 pr-4">
                {generatedCards.map((card, index) => (
                  <Card key={index} className="bg-muted/50">
                    <CardContent className="p-4 grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground">
                          FRONT
                        </p>
                        <p className="text-sm">{card.front}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground">
                          BACK
                        </p>
                        <p className="text-sm">{card.back}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button size="lg" onClick={handleCreateDeck} disabled={isLoading}>
          Create Deck
        </Button>
      </div>
    </div>
  );
}
