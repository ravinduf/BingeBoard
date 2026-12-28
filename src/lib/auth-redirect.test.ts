import { describe, expect, it } from "vitest";

import {
  getHomeAliasRedirectPath,
  getPostAuthRedirectPath,
  getUnauthenticatedRedirectPath,
  HOME_PATH,
  SIGN_IN_PATH,
} from "./auth-redirect";

describe("auth redirects", () => {
  it("sends signed-out home visits to sign-in", () => {
    expect(getUnauthenticatedRedirectPath()).toBe(SIGN_IN_PATH);
    expect(getUnauthenticatedRedirectPath()).toBe("/auth/signin");
  });

  it("treats /home as an alias for /", () => {
    expect(getHomeAliasRedirectPath()).toBe(HOME_PATH);
    expect(getHomeAliasRedirectPath()).toBe("/");
  });

  it("sends successful auth to Home", () => {
    expect(getPostAuthRedirectPath()).toBe(HOME_PATH);
    expect(getPostAuthRedirectPath()).toBe("/");
  });
});
