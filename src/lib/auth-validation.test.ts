import { describe, expect, it } from "vitest";

import {
  displayNameFromEmail,
  getFieldErrors,
  signInSchema,
  signUpSchema,
} from "./auth-validation";

describe("signInSchema", () => {
  it("rejects empty fields", () => {
    const result = signInSchema.safeParse({ email: "", password: "" });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(getFieldErrors(result.error)).toEqual({
        email: "Can't be empty",
        password: "Can't be empty",
      });
    }
  });

  it("rejects an invalid email", () => {
    const result = signInSchema.safeParse({
      email: "not-an-email",
      password: "password123",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(getFieldErrors(result.error).email).toBe(
        "Please enter a valid email address",
      );
    }
  });

  it("rejects a short password", () => {
    const result = signInSchema.safeParse({
      email: "user@example.com",
      password: "short",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(getFieldErrors(result.error).password).toBe(
        "Password must be at least 8 characters",
      );
    }
  });

  it("accepts a valid email and password", () => {
    const result = signInSchema.safeParse({
      email: "user@example.com",
      password: "password123",
    });

    expect(result.success).toBe(true);
  });
});

describe("signUpSchema", () => {
  it("rejects a password mismatch", () => {
    const result = signUpSchema.safeParse({
      email: "user@example.com",
      password: "password123",
      confirmPassword: "password124",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(getFieldErrors(result.error).confirmPassword).toBe(
        "Passwords do not match",
      );
    }
  });

  it("accepts matching passwords", () => {
    const result = signUpSchema.safeParse({
      email: "user@example.com",
      password: "password123",
      confirmPassword: "password123",
    });

    expect(result.success).toBe(true);
  });
});

describe("displayNameFromEmail", () => {
  it("uses the email local part", () => {
    expect(displayNameFromEmail("binge.fan@example.com")).toBe("binge.fan");
  });
});
