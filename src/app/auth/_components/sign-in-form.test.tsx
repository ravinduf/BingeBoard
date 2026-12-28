import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { SIGN_UP_PATH } from "@/lib/auth-redirect";

import { SignInForm } from "./sign-in-form";

const signInEmail = vi.fn();
const useSession = vi.fn();

const replace = vi.fn();
const refresh = vi.fn();

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: {
    href: string;
    children: ReactNode;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    replace,
    refresh,
  }),
}));

vi.mock("@/lib/auth-client", () => ({
  authClient: {
    signIn: {
      email: (...args: unknown[]) => signInEmail(...args),
    },
    signOut: vi.fn(),
    useSession: () => useSession(),
  },
}));

describe("SignInForm", () => {
  beforeEach(() => {
    signInEmail.mockReset();
    replace.mockReset();
    refresh.mockReset();
    useSession.mockReturnValue({ data: null, isPending: false });
  });

  it("renders the sign-in fields and sign-up link", () => {
    render(<SignInForm />);

    expect(screen.getByRole("heading", { name: "Login" })).toBeInTheDocument();
    expect(screen.getByLabelText("Email address")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Login to your account" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Sign Up" })).toHaveAttribute(
      "href",
      SIGN_UP_PATH,
    );
  });

  it("shows validation errors and does not call the auth client", async () => {
    const user = userEvent.setup();
    render(<SignInForm />);

    await user.click(screen.getByRole("button", { name: "Login to your account" }));

    expect(await screen.findAllByText("Can't be empty")).toHaveLength(2);
    expect(signInEmail).not.toHaveBeenCalled();
  });

  it("submits credentials through the auth client", async () => {
    const user = userEvent.setup();
    signInEmail.mockResolvedValue({ data: { user: {} }, error: null });
    render(<SignInForm />);

    await user.type(screen.getByLabelText("Email address"), "user@example.com");
    await user.type(screen.getByLabelText("Password"), "password123");
    await user.click(screen.getByRole("button", { name: "Login to your account" }));

    await waitFor(() => {
      expect(signInEmail).toHaveBeenCalledWith({
        email: "user@example.com",
        password: "password123",
      });
    });
    await waitFor(() => {
      expect(replace).toHaveBeenCalledWith("/");
    });
  });

  it("shows an auth error from the client", async () => {
    const user = userEvent.setup();
    signInEmail.mockResolvedValue({
      data: null,
      error: { code: "INVALID_EMAIL_OR_PASSWORD" },
    });
    render(<SignInForm />);

    await user.type(screen.getByLabelText("Email address"), "user@example.com");
    await user.type(screen.getByLabelText("Password"), "password123");
    await user.click(screen.getByRole("button", { name: "Login to your account" }));

    expect(
      await screen.findByRole("alert"),
    ).toHaveTextContent("Invalid email or password");
  });
});
