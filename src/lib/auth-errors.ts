type AuthClientError = {
  code?: string;
  message?: string;
  status?: number;
} | null;

const ERROR_MESSAGES: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: "Invalid email or password",
  USER_ALREADY_EXISTS: "An account with this email already exists",
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL:
    "An account with this email already exists",
  INVALID_EMAIL: "Please enter a valid email address",
  PASSWORD_TOO_SHORT: "Password must be at least 8 characters",
  PASSWORD_TOO_LONG: "Password is too long",
};

export function mapAuthError(error: AuthClientError) {
  if (!error) {
    return "Something went wrong. Please try again.";
  }

  if (error.code && ERROR_MESSAGES[error.code]) {
    return ERROR_MESSAGES[error.code];
  }

  if (error.message) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}
