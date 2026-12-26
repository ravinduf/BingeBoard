import type { Metadata } from "next";

import { AuthShell } from "@/app/auth/_components/auth-shell";
import { SignUpForm } from "@/app/auth/_components/sign-up-form";

export const metadata: Metadata = {
  title: "Sign Up | BingeBoard",
};

export default function SignUpPage() {
  return (
    <AuthShell>
      <SignUpForm />
    </AuthShell>
  );
}