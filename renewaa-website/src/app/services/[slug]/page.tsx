import { services, Service } from "@/lib/services"
import ServiceDetailClient from "./ServiceDetailClient"
import { notFound } from "next/navigation"
import { Metadata } from "next"

export async function generateStaticParams() {
    return services.map((service) => ({
        slug: service.slug,
    }))
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params
    const service = services.find((s) => s.slug === slug)

    return {
        title: service?.title || "Service",
        description: service?.overview || service?.description || "Professional energy service by Renewaa Sri Lanka.",
        alternates: {
            canonical: `https://renewaa.com/services/${slug}`,
        },
    }
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const serviceData = services.find((s) => s.slug === slug) as Service | undefined

    if (!serviceData) {
        notFound()
    }

    const { icon, ...serializableService } = serviceData;

    return <ServiceDetailClient service={serializableService} />
}