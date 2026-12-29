import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CompareClient } from "./compare-client";

export const metadata: Metadata = {
  title: "Theme Compare (Dev) | Soundgoose",
  robots: { index: false, follow: false },
};

export default function ComparePage() {
  if (process.env.NODE_ENV !== "development") {
    notFound();
  }

  return <CompareClient />;
}
