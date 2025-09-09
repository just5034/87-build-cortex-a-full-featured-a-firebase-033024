import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getDecks } from "@/lib/data";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default async function DecksPage() {
  const allDecks = await getDecks();
  const publicDecks = allDecks.filter((deck) => deck.isPublic);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Public Decks</h1>
        <p className="text-muted-foreground">
          Browse decks created by the community.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {publicDecks.map((deck) => (
          <Card
            key={deck.id}
            className="flex flex-col hover:shadow-lg transition-shadow"
          >
            {deck.coverImage && (
              <div className="relative h-40 w-full">
                <Image
                  src={deck.coverImage}
                  alt={deck.title}
                  fill
                  className="object-cover rounded-t-lg"
                  data-ai-hint="flashcard subject"
                />
              </div>
            )}
            <CardHeader>
              <CardTitle className="line-clamp-1">{deck.title}</CardTitle>
              <CardDescription>
                {deck.cards.length} cards by {deck.author}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground line-clamp-2">
                {deck.description}
              </p>
            </CardContent>
            <div className="p-6 pt-0 flex justify-end">
              <Button asChild>
                <Link href={`/decks/${deck.id}`}>
                  View Deck <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
