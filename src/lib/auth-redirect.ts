export const HOME_PATH = "/";
export const HOME_ALIAS_PATH = "/home";
export const SIGN_IN_PATH = "/auth/signin";
export const SIGN_UP_PATH = "/auth/signup";
export const MOVIES_PATH = "/movies";
export const TV_SERIES_PATH = "/tv-series";
export const BOOKMARKS_PATH = "/bookmarks";

/** Signed-out visits to `/` go to the sign-in screen. */
export function getUnauthenticatedRedirectPath() {
  return SIGN_IN_PATH;
}

/** `/home` is an alias for the signed-in home route. */
export function getHomeAliasRedirectPath() {
  return HOME_PATH;
}

/** After a successful sign-in or sign-up, send the user to Home. */
export function getPostAuthRedirectPath() {
  return HOME_PATH;
}
