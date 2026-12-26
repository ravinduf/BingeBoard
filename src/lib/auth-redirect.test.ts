import { describe, expect, it } from "vitest";

import { getHomeRedirectPath, SIGN_IN_PATH } from "./auth-redirect";

describe("getHomeRedirectPath", () => {
  it("sends the home route to sign-in", () => {
    expect(getHomeRedirectPath()).toBe(SIGN_IN_PATH);
    expect(getHomeRedirectPath()).toBe("/auth/signin");
  });
});
