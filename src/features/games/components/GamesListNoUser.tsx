import { Zap } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

import { SignInButton } from "@/features/auth/components/SignInButton";
import { SignUpButton } from "@/features/auth/components/SignUpButton";

export default function GamesListNoUser() {
  return (
    <section
      aria-labelledby="games-page-no-user-title"
      className="flex flex-col items-center justify-center gap-6 text-center rounded-lg border p-6"
    >
      <div className="max-w-xl space-y-3">
        <h1
          id="games-page-no-user-title"
          className="text-3xl font-bold tracking-tight"
        >
          Save your games
        </h1>

        <p className="text-muted-foreground">
          Create a free account to save your games, players, and match settings.
          Come back anytime and pick up where you left off.
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
        <SignInButton />
        <SignUpButton />
      </div>
      <p className="text-sm text-muted-foreground">
        Want to generate teams without creating an account?
      </p>

      <Button asChild variant="outline" className="w-full sm:w-auto">
        <Link href="/quick-game" aria-label="Quick Game">
          <Zap className="size-4" aria-hidden="true" />

          <span>Try Quick Game</span>
        </Link>
      </Button>
    </section>
  );
}
