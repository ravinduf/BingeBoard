"use client";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { authInputClassName } from "./auth-styles";

type AuthTextFieldProps = {
  id: string;
  name: string;
  label: string;
  type?: "email" | "password" | "text";
  autoComplete?: string;
  placeholder: string;
  error?: string;
  disabled?: boolean;
};

export function AuthTextField({
  id,
  name,
  label,
  type = "text",
  autoComplete,
  placeholder,
  error,
  disabled,
}: AuthTextFieldProps) {
  const errorId = `${id}-error`;

  return (
    <Field data-invalid={error ? true : undefined} className="gap-1">
      <FieldLabel htmlFor={id} className="sr-only">
        {label}
      </FieldLabel>
      <Input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={authInputClassName}
      />
      {error ? <FieldError id={errorId}>{error}</FieldError> : null}
    </Field>
  );
}
