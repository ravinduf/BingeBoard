import { z } from "zod";

export const MIN_PASSWORD_LENGTH = 8;

const emailSchema = z
  .string()
  .trim()
  .min(1, { error: "Can't be empty" })
  .pipe(z.email({ error: "Please enter a valid email address" }));

const passwordSchema = z
  .string()
  .min(1, { error: "Can't be empty" })
  .min(MIN_PASSWORD_LENGTH, {
    error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters`,
  });

export const signInSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

export const signUpSchema = z
  .object({
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string().min(1, { error: "Can't be empty" }),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    error: "Passwords do not match",
  });

export type SignInValues = z.infer<typeof signInSchema>;
export type SignUpValues = z.infer<typeof signUpSchema>;

export function getFieldErrors(error: z.ZodError) {
  const fieldErrors: Record<string, string> = {};

  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }

  return fieldErrors;
}

/** Better Auth requires a name; the screens only collect email. */
export function displayNameFromEmail(email: string) {
  const localPart = email.trim().split("@")[0]?.trim();
  return localPart && localPart.length > 0 ? localPart : "User";
}
