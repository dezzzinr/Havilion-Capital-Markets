import type { Metadata } from "next";
import MarketingSite from "@/components/marketing-site";

export const metadata: Metadata = {
  title: "Supported Markets | Havilion Capital Markets",
  description: "Explore the digital assets supported by the Havilion Capital Markets workspace.",
};

export default function MarketsPage() {
  return <MarketingSite page="markets"/>;
}
