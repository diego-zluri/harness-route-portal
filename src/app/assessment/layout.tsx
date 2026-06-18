import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Route Assessment | Harness",
  description:
    "Answer a few questions to begin your AI-powered route assessment.",
};

export default function AssessmentLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
