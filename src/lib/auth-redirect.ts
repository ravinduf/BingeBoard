export const SIGN_IN_PATH = "/auth/signin";
export const SIGN_UP_PATH = "/auth/signup";

/** Unauthenticated visits to `/` go to the sign-in screen. */
export function getHomeRedirectPath() {
  return SIGN_IN_PATH;
}
