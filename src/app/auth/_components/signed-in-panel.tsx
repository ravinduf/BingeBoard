"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { authClient } from "@/lib/auth-client";

import {
  authCardClassName,
  authFooterClassName,
  authHeaderClassName,
  authSubmitClassName,
  authTitleClassName,
} from "./auth-styles";

export function SignedInPanel({ email }: { email: string }) {
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSignOut() {
    setIsSigningOut(true);
    setError(null);

    const { error: signOutError } = await authClient.signOut();

    if (signOutError) {
      setError(signOutError.message ?? "Could not sign out. Please try again.");
      setIsSigningOut(false);
    }
  }

  return (
    <Card className={authCardClassName}>
      <CardHeader className={authHeaderClassName}>
        <h1 className={authTitleClassName}>You&apos;re signed in</h1>
      </CardHeader>
      <CardContent>
        <p className="text-[15px] leading-[1.25] font-light text-foreground">
          Signed in as {email}.
        </p>
        {error ? (
          <p className="mt-4 text-[13px] font-light text-destructive" role="alert">
            {error}
          </p>
        ) : null}
      </CardContent>
      <CardFooter className={authFooterClassName}>
        <Button
          type="button"
          className={authSubmitClassName}
          disabled={isSigningOut}
          onClick={handleSignOut}
        >
          {isSigningOut ? "Signing out..." : "Sign out"}
        </Button>
      </CardFooter>
    </Card>
  );
}
