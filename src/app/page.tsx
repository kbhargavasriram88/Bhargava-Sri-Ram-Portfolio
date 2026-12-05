import type { Metadata } from "next";
import { PortfolioSelectionView } from "@/components/selection/PortfolioSelectionView";

export const metadata: Metadata = {
  title: "Bhargav Sri Ram — Developer & Video Editor | Portfolio Selection",
  description:
    "Two Passions. One Vision. Choose between Bhargav Tech 4.0 (Full-Stack Developer & AI/ML) and Bhargav Sri Ram — Video Editor.",
  alternates: {
    canonical: "/",
  },
};

export default function PortfolioSelectionPage() {
  return <PortfolioSelectionView />;
}
