import type { Metadata } from "next";

import { AuthShell } from "@/app/auth/_components/auth-shell";
import { SignInForm } from "@/app/auth/_components/sign-in-form";

export const metadata: Metadata = {
  title: "Login | BingeBoard",
};

export default function SignInPage() {
  return (
    <AuthShell>
      <SignInForm />
    </AuthShell>
  );
}