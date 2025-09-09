import { getDeckById } from "@/lib/data";
import { notFound } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, BookOpen, Edit } from "lucide-react";
import Image from "next/image";

export default async function DeckDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const deck = await getDeckById(params.id);

  if (!deck) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/dashboard">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{deck.title}</h1>
          <p className="text-muted-foreground">{deck.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-4">
          <Card>
            {deck.coverImage && (
              <div className="relative h-48 w-full">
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
              <CardTitle>Deck Info</CardTitle>
              <CardDescription>Created by {deck.author}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">{deck.cards.length}</p>
              <p className="text-sm text-muted-foreground">
                Cards in this deck
              </p>
              <div className="flex flex-col gap-2 mt-6">
                <Button asChild size="lg">
                  <Link href={`/decks/${deck.id}/study`}>
                    <BookOpen className="mr-2 h-4 w-4" /> Start Studying
                  </Link>
                </Button>
                <Button asChild variant="secondary">
                  <Link href={`/decks/${deck.id}/edit`}>
                    <Edit className="mr-2 h-4 w-4" /> Edit Deck
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Cards</CardTitle>
              <CardDescription>
                All cards included in this deck.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Front</TableHead>
                    <TableHead>Back</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {deck.cards.map((card) => (
                    <TableRow key={card.id}>
                      <TableCell className="font-medium">{card.front}</TableCell>
                      <TableCell>{card.back}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
