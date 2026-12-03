"use client";

import { useHexclaveApp } from "@hexclave/next";
import { UserPlus } from "lucide-react";

import { Button } from "@/components/ui/button";

interface SignUpButtonProps {
  responsive?: boolean;
}

export function SignUpButton({ responsive = false }: SignUpButtonProps) {
  const app = useHexclaveApp();

  return (
    <Button
      type="button"
      onClick={() => app.redirectToSignUp()}
      aria-label="Sign Up"
      className="w-full sm:w-auto"
    >
      <UserPlus className="size-4" aria-hidden="true" />

      <span className={responsive ? "hidden md:inline" : undefined}>
        Sign Up
      </span>
    </Button>
  );
}
