import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Project Portfolio | Solar Installations, EV & Forklift Battery Conversions",
  description:
    "View Renewaa's successful projects: industrial forklift battery conversions, EV battery upgrades, solar power installations, and custom lithium battery solutions across Sri Lanka.",
  keywords: [
    "solar installation Sri Lanka",
    "forklift battery conversion",
    "EV battery project",
    "lithium battery projects",
    "Renewaa portfolio",
    "energy solutions case studies",
  ],
  alternates: {
    canonical: "https://renewaa.com/portfolio",
  },
}

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}