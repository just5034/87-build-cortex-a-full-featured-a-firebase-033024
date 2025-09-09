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
import { ArrowRight, BookOpen, PlusCircle } from "lucide-react";
import Image from "next/image";
import { ProgressChart } from "@/components/progress-chart";
import { ActivityChart } from "@/components/activity-chart";

export default async function DashboardPage() {
  const allDecks = await getDecks();
  const myDecks = allDecks.filter((deck) => !deck.isPublic);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's your learning overview.
          </p>
        </div>
        <Button asChild>
          <Link href="/decks/create">
            <PlusCircle className="mr-2 h-4 w-4" />
            Create New Deck
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Weekly Activity</CardTitle>
            <CardDescription>
              Your study consistency over the last 7 days.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ActivityChart />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Overall Mastery</CardTitle>
            <CardDescription>
              Your long-term recall rate across all decks.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ProgressChart />
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="text-2xl font-bold tracking-tight mb-4">My Decks</h2>
        {myDecks.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {myDecks.map((deck) => (
              <Card key={deck.id} className="flex flex-col">
                {deck.coverImage && (
                  <div className="relative h-40 w-full">
                    <Image
                      src={deck.coverImage}
                      alt={deck.title}
                      fill
                      className="object-cover rounded-t-lg"
                      data-ai-hint="chemistry lab"
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{deck.title}</CardTitle>
                  <CardDescription>{deck.cards.length} cards</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {deck.description}
                  </p>
                </CardContent>
                <div className="p-6 pt-0 flex gap-2">
                  <Button asChild className="w-full">
                    <Link href={`/decks/${deck.id}/study`}>
                      <BookOpen className="mr-2 h-4 w-4" /> Study
                    </Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href={`/decks/${deck.id}`}>
                      View <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 border-2 border-dashed rounded-lg">
            <h3 className="text-lg font-medium">No decks yet!</h3>
            <p className="text-muted-foreground mt-2">
              Create your first deck to start learning.
            </p>
            <Button asChild className="mt-4">
              <Link href="/decks/create">Create Deck</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
