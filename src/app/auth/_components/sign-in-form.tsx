"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import { authClient } from "@/lib/auth-client";
import { mapAuthError } from "@/lib/auth-errors";
import { SIGN_UP_PATH } from "@/lib/auth-redirect";
import { getFieldErrors, signInSchema } from "@/lib/auth-validation";

import { AuthTextField } from "./auth-text-field";
import {
  authCardClassName,
  authFooterClassName,
  authSubmitClassName,
  authTitleClassName,
  authHeaderClassName,
} from "./auth-styles";
import { SignedInPanel } from "./signed-in-panel";

export function SignInForm() {
  const { data: session, isPending } = authClient.useSession();
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const formData = new FormData(event.currentTarget);
    const parsed = signInSchema.safeParse({
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
    });

    if (!parsed.success) {
      setFieldErrors(getFieldErrors(parsed.error));
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const { error } = await authClient.signIn.email({
        email: parsed.data.email,
        password: parsed.data.password,
      });

      if (error) {
        setFormError(mapAuthError(error));
      }
    } catch {
      setFormError("Unable to sign in right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isPending) {
    return (
      <Card className={authCardClassName}>
        <CardContent>
          <p className="text-[15px] font-light">Checking your session...</p>
        </CardContent>
      </Card>
    );
  }

  if (session?.user) {
    return <SignedInPanel email={session.user.email} />;
  }

  return (
    <Card className={authCardClassName}>
      <CardHeader className={authHeaderClassName}>
        <h1 className={authTitleClassName}>Login</h1>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} noValidate>
          <FieldGroup className="gap-6">
            <AuthTextField
              id="signin-email"
              name="email"
              label="Email address"
              type="email"
              autoComplete="email"
              placeholder="Email address"
              error={fieldErrors.email}
              disabled={isSubmitting}
            />
            <AuthTextField
              id="signin-password"
              name="password"
              label="Password"
              type="password"
              autoComplete="current-password"
              placeholder="Password"
              error={fieldErrors.password}
              disabled={isSubmitting}
            />
          </FieldGroup>
          {formError ? (
            <p className="mt-4 text-[13px] font-light text-destructive" role="alert">
              {formError}
            </p>
          ) : null}
          <Button
            type="submit"
            className={authSubmitClassName}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Logging in..." : "Login to your account"}
          </Button>
        </form>
      </CardContent>
      <CardFooter className={authFooterClassName}>
        <p>
          Don&apos;t have an account?{" "}
          <Link
            href={SIGN_UP_PATH}
            className="text-[var(--colors-red-500)] hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
