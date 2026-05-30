import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Blog | Lithium Battery Technology, Solar Energy & EV Insights",
  description:
    "Read Renewaa's blog for expert insights on lithium battery technology, solar energy systems, EV battery maintenance, and sustainable energy solutions in Sri Lanka.",
  keywords: [
    "lithium battery blog",
    "solar energy articles",
    "EV battery technology",
    "battery maintenance tips",
    "Renewaa blog",
    "sustainable energy Sri Lanka",
    "Forklift repair"
  ],
  alternates: {
    canonical: "https://renewaa.com/blog",
  },
}

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}