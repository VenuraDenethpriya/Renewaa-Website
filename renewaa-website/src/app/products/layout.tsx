import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Lithium Battery Packs & Solar Products | Best Battery Price Sri Lanka",
  description:
    "Browse Renewaa's lithium battery packs, solar battery systems, forklift battery packs, E-bike batteries, and industrial energy storage solutions. Competitive battery prices in Sri Lanka.",
  keywords: [
    "lithium battery packs Sri Lanka",
    "solar battery price Sri Lanka",
    "forklift battery packs",
    "E-bike battery price",
    "hybrid solar battery system",
    "industrial battery backup",
    "LFP battery Sri Lanka",
    "Renewaa products",
  ],
  alternates: {
    canonical: "https://renewaa.com/products",
  },
}

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}