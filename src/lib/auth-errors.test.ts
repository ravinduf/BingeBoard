import { describe, expect, it } from "vitest";

import { mapAuthError } from "./auth-errors";

describe("mapAuthError", () => {
  it("maps invalid credentials", () => {
    expect(mapAuthError({ code: "INVALID_EMAIL_OR_PASSWORD" })).toBe(
      "Invalid email or password",
    );
  });

  it("maps a duplicate account", () => {
    expect(mapAuthError({ code: "USER_ALREADY_EXISTS" })).toBe(
      "An account with this email already exists",
    );
  });

  it("falls back to the provider message", () => {
    expect(mapAuthError({ message: "Too many requests" })).toBe(
      "Too many requests",
    );
  });
});
