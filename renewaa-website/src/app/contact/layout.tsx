import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Renewaa | Get a Quote for Battery & Solar Solutions",
  description:
    "Contact Renewaa for EV custom battery quotes, E-bike battery services, forklift battery repair, solar power installations, and lithium battery packs in Sri Lanka. Call +94 743 020 154.",
  keywords: [
    "contact Renewaa",
    "battery quote Sri Lanka",
    "solar power quote",
    "EV battery service inquiry",
    "forklift battery repair quote",
    "lithium battery price inquiry",
  ],
  alternates: {
    canonical: "/contact",
  },
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}