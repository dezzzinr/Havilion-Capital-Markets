import type { Metadata } from "next";
import MarketingSite from "@/components/marketing-site";

export const metadata: Metadata = {
  title: "Havilion Capital Markets | Explore Digital Asset Markets",
  description: "Explore digital asset markets and platform features. Create an account to trade or manage funds with Havilion Capital Markets.",
};

export default function HomePage() {
  return <MarketingSite/>;
}
