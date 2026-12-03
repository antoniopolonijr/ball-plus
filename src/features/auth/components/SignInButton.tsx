"use client";

import { useHexclaveApp } from "@hexclave/next";
import { LogIn } from "lucide-react";

import { Button } from "@/components/ui/button";

interface SignInButtonProps {
  responsive?: boolean;
}

export function SignInButton({ responsive = false }: SignInButtonProps) {
  const app = useHexclaveApp();

  return (
    <Button
      type="button"
      onClick={() => app.redirectToSignIn()}
      aria-label="Sign In"
      className="w-full sm:w-auto"
    >
      <LogIn className="size-4" aria-hidden="true" />

      <span className={responsive ? "hidden md:inline" : undefined}>
        Sign In
      </span>
    </Button>
  );
}
