import type { Metadata } from "next";
import MarketingSite from "@/components/marketing-site";

export const metadata: Metadata = {
  title: "FAQs | Havilion Capital Markets",
  description: "Answers about Havilion markets, demo access, account activity, and supported assets.",
};

export default function FAQPage() {
  return <MarketingSite page="faq"/>;
}
