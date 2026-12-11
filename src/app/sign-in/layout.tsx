import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign in | Havilion Capital Markets",
  description: "Securely sign in to your Havilion Capital Markets account.",
};

export default function SignInLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
