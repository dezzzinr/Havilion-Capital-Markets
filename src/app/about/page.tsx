import type { Metadata } from "next";
import MarketingSite from "@/components/marketing-site";

export const metadata: Metadata = {
  title: "About | Havilion Capital Markets",
  description: "Learn about the Havilion Capital Markets digital asset discovery workspace and account tools.",
};

export default function AboutPage() {
  return <MarketingSite page="about"/>;
}
