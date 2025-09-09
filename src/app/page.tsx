import { Button } from "@/components/ui/button";
import Link from "next/link";
import { BrainCircuit, Layers, Target } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <BrainCircuit className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold text-foreground">CortexCards</h1>
        </div>
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Get Started</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-grow">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center py-20 sm:py-28 lg:py-36">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground tracking-tight">
            Master Anything with Adaptive Learning
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-muted-foreground">
            CortexCards uses AI and spaced repetition to create personalized
            study plans that help you learn faster and remember longer.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/signup">Start Learning for Free</Link>
            </Button>
          </div>
        </section>

        <section className="bg-card py-20 sm:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-foreground">
                A smarter way to study
              </h3>
              <p className="mt-4 text-lg text-muted-foreground">
                Core features designed for serious learners.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="p-6">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 mx-auto mb-6">
                  <BrainCircuit className="h-8 w-8 text-primary" />
                </div>
                <h4 className="text-xl font-semibold text-foreground">
                  AI-Powered Generation
                </h4>
                <p className="mt-2 text-muted-foreground">
                  Instantly generate flashcard decks on any topic with our
                  advanced AI.
                </p>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 mx-auto mb-6">
                  <Layers className="h-8 w-8 text-primary" />
                </div>
                <h4 className="text-xl font-semibold text-foreground">
                  Spaced Repetition
                </h4>
                <p className="mt-2 text-muted-foreground">
                  Our SRS algorithm optimizes your study schedule for maximum
                  retention.
                </p>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 mx-auto mb-6">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h4 className="text-xl font-semibold text-foreground">
                  Progress Tracking
                </h4>
                <p className="mt-2 text-muted-foreground">
                  Visualize your learning journey with detailed analytics and
                  insights.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} CortexCards. All rights reserved.</p>
      </footer>
    </div>
  );
}
