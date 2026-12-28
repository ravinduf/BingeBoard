import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { SIGN_IN_PATH } from "@/lib/auth-redirect";

import { SignUpForm } from "./sign-up-form";

const signUpEmail = vi.fn();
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
    signUp: {
      email: (...args: unknown[]) => signUpEmail(...args),
    },
    signOut: vi.fn(),
    useSession: () => useSession(),
  },
}));

describe("SignUpForm", () => {
  beforeEach(() => {
    signUpEmail.mockReset();
    replace.mockReset();
    refresh.mockReset();
    useSession.mockReturnValue({ data: null, isPending: false });
  });

  it("renders the sign-up fields and login link", () => {
    render(<SignUpForm />);

    expect(screen.getByRole("heading", { name: "Sign Up" })).toBeInTheDocument();
    expect(screen.getByLabelText("Email address")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(screen.getByLabelText("Repeat password")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Create an account" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Login" })).toHaveAttribute(
      "href",
      SIGN_IN_PATH,
    );
  });

  it("blocks submit when passwords do not match", async () => {
    const user = userEvent.setup();
    render(<SignUpForm />);

    await user.type(screen.getByLabelText("Email address"), "user@example.com");
    await user.type(screen.getByLabelText("Password"), "password123");
    await user.type(screen.getByLabelText("Repeat password"), "password124");
    await user.click(screen.getByRole("button", { name: "Create an account" }));

    expect(await screen.findByText("Passwords do not match")).toBeInTheDocument();
    expect(signUpEmail).not.toHaveBeenCalled();
  });

  it("submits a derived name through the auth client", async () => {
    const user = userEvent.setup();
    signUpEmail.mockResolvedValue({ data: { user: {} }, error: null });
    render(<SignUpForm />);

    await user.type(screen.getByLabelText("Email address"), "fan@example.com");
    await user.type(screen.getByLabelText("Password"), "password123");
    await user.type(screen.getByLabelText("Repeat password"), "password123");
    await user.click(screen.getByRole("button", { name: "Create an account" }));

    await waitFor(() => {
      expect(signUpEmail).toHaveBeenCalledWith({
        name: "fan",
        email: "fan@example.com",
        password: "password123",
      });
    });
    await waitFor(() => {
      expect(replace).toHaveBeenCalledWith("/");
    });
  });
});
