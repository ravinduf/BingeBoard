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
import { SIGN_IN_PATH } from "@/lib/auth-redirect";
import {
  displayNameFromEmail,
  getFieldErrors,
  signUpSchema,
} from "@/lib/auth-validation";

import { AuthTextField } from "./auth-text-field";
import {
  authCardClassName,
  authFooterClassName,
  authHeaderClassName,
  authSubmitClassName,
  authTitleClassName,
} from "./auth-styles";
import { SignedInPanel } from "./signed-in-panel";

export function SignUpForm() {
  const { data: session, isPending } = authClient.useSession();
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const formData = new FormData(event.currentTarget);
    const parsed = signUpSchema.safeParse({
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      confirmPassword: String(formData.get("confirmPassword") ?? ""),
    });

    if (!parsed.success) {
      setFieldErrors(getFieldErrors(parsed.error));
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const { error } = await authClient.signUp.email({
        name: displayNameFromEmail(parsed.data.email),
        email: parsed.data.email,
        password: parsed.data.password,
      });

      if (error) {
        setFormError(mapAuthError(error));
      }
    } catch {
      setFormError("Unable to create an account right now. Please try again.");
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
        <h1 className={authTitleClassName}>Sign Up</h1>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} noValidate>
          <FieldGroup className="gap-6">
            <AuthTextField
              id="signup-email"
              name="email"
              label="Email address"
              type="email"
              autoComplete="email"
              placeholder="Email address"
              error={fieldErrors.email}
              disabled={isSubmitting}
            />
            <AuthTextField
              id="signup-password"
              name="password"
              label="Password"
              type="password"
              autoComplete="new-password"
              placeholder="Password"
              error={fieldErrors.password}
              disabled={isSubmitting}
            />
            <AuthTextField
              id="signup-confirm-password"
              name="confirmPassword"
              label="Repeat password"
              type="password"
              autoComplete="new-password"
              placeholder="Repeat Password"
              error={fieldErrors.confirmPassword}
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
            {isSubmitting ? "Creating account..." : "Create an account"}
          </Button>
        </form>
      </CardContent>
      <CardFooter className={authFooterClassName}>
        <p>
          Already have an account?{" "}
          <Link
            href={SIGN_IN_PATH}
            className="text-[var(--colors-red-500)] hover:underline"
          >
            Login
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
