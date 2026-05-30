import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Energy Services | EV Battery, E-Bike Battery, Forklift Repair & Solar Power",
  description:
    "Explore Renewaa's energy services: EV custom battery solutions, E-bike battery supply & repair, forklift battery repair & packs, solar power systems (on-grid, off-grid, hybrid), and custom lithium battery engineering in Sri Lanka.",
  keywords: [
    "EV battery repair Sri Lanka",
    "E-bike battery supply",
    "E-bike battery repair",
    "forklift battery repair",
    "forklift battery packs",
    "solar power systems Sri Lanka",
    "on grid solar",
    "off grid solar",
    "hybrid solar battery",
    "custom lithium battery",
    "Renewaa services",
  ],
  alternates: {
    canonical: "https://renewaa.com/services",
  },
}

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}