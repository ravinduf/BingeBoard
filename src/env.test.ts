import { afterEach, describe, expect, it, vi } from "vitest";

import { getServerEnv } from "./env";

describe("getServerEnv", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("returns validated env when required vars are set", () => {
    vi.stubEnv(
      "DATABASE_URL",
      "postgresql://postgres:postgres@localhost:5432/entertainment_app",
    );
    vi.stubEnv("BETTER_AUTH_SECRET", "a".repeat(32));
    vi.stubEnv("BETTER_AUTH_URL", "http://localhost:3000");

    const env = getServerEnv();

    expect(env.DATABASE_URL).toContain("postgresql://");
    expect(env.BETTER_AUTH_SECRET).toHaveLength(32);
    expect(env.BETTER_AUTH_URL).toBe("http://localhost:3000");
  });

  it("throws when BETTER_AUTH_SECRET is too short", () => {
    vi.stubEnv(
      "DATABASE_URL",
      "postgresql://postgres:postgres@localhost:5432/entertainment_app",
    );
    vi.stubEnv("BETTER_AUTH_SECRET", "short");

    expect(() => getServerEnv()).toThrow(/Invalid environment variables/);
  });
});