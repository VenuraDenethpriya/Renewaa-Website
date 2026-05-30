"use client"

import Link from "next/link"
import { Check, ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SerializableService, Service, services } from "@/lib/services"
import Image from "next/image"
import React from "react"




// interface PageProps {
//     params: Promise<{ slug: string }>
// }

export async function generateStaticParams() {
    return services.map((service) => ({
        slug: service.slug,
    }))
}

export default function ServiceDetailClient({ service }: { service: SerializableService }) {
    // const { slug } = React.use(params)
    // const service = services.find((s) => s.slug === slug)
    const originalService = services.find(s => s.slug === service.slug);
    const Icon = originalService?.icon;

    const handleWhatsAppClick = () => {
        const phoneNumber = "+94743020154"
        const message = "Hello! I would like to get quote for my requirements."
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
        window.open(whatsappUrl, "_blank")
    }

    if (!service) {
        return (
            <main className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-center p-4">
                {Icon && <Icon className="w-9 h-9 text-blue-400" />}
                <h1 className="text-4xl font-bold text-white mb-4">Service Not Found</h1>
                <Link href="/service">
                    <Button variant="outline" className="text-black border-white/20 hover:bg-white/10">
                        Back to Services
                    </Button>
                </Link>
            </main>
        )
    }

    return (
        <main className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 relative overflow-x-hidden selection:bg-blue-500/30">
            {/* GLOBAL BACKGROUND */}
            <div className="pointer-events-none fixed inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-cyan-500/10 to-transparent" />
                <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-blue-500/20 blur-[140px] rounded-full -translate-y-1/3 translate-x-1/3" />
                <div className="absolute bottom-0 left-0 w-[700px] h-[700px] bg-cyan-400/20 blur-[140px] rounded-full translate-y-1/3 -translate-x-1/3" />
                <div className="absolute inset-0 bg-[url('/noise.webp')] opacity-[0.035] mix-blend-soft-light" />
            </div>

            {/* NAV */}
            <div className="relative z-10 container mx-auto px-6 lg:px-12 pt-10">
                <Link href="/service">
                    <Button
                        variant="ghost"
                        className="group text-slate-400 hover:text-white hover:bg-white/5 pl-2"
                    >
                        <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
                        Back to Services
                    </Button>
                </Link>
            </div>

            {/* HERO */}
            <section className="relative z-10 py-20 lg:py-28">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        {/* IMAGE */}
                        <div className="relative group">
                            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-600 to-cyan-600 blur opacity-30 group-hover:opacity-50 transition" />
                            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] border border-white/10 shadow-2xl">
                                <Image
                                    src={service.image as string}
                                    alt={service.title as string}className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    priority={true}
                                    height={400}
                                    width={300}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            </div>

                            {/* <div className="absolute -bottom-6 -right-6 w-20 h-20 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center shadow-xl">
                                <service.icon className="w-9 h-9 text-blue-400" />
                            </div> */}
                            <div className="absolute -bottom-6 -right-6 w-20 h-20 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center">
                                {Icon && <Icon className="w-9 h-9 text-blue-400" />}
                            </div>
                        </div>

                        {/* CONTENT */}
                        <div className="space-y-10">
                            <div>
                                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
                                    {Icon && <Icon className="w-4 h-4" />}
                                    Premium Energy Service
                                </span>

                                <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight text-white">
                                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">
                                        {String(service.title)}
                                    </span>
                                </h1>

                                <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-xl">
                                    {String(service.description)}
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-4">
                                <Link href="/#contact">
                                    <Button
                                        size="lg"
                                        className="rounded-full px-9 h-13 bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_30px_-6px_rgba(37,99,235,0.7)] hover:-translate-y-0.5 transition"
                                    >
                                        Contact Us
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </Link>

                                <Button
                                    variant="outline"
                                    size="lg"
                                    className="rounded-full px-9 h-13 border-white/15 text-black hover:bg-white/5 hover:text-white"
                                    onClick={handleWhatsAppClick}
                                >
                                    Get Quote
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SPECIFICATIONS */}
            <section className="relative z-10 py-14 bg-white/[0.03] border-y border-white/5">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                        {Object.entries(service)
                            .filter(([key]) => !['slug', 'title', 'description', 'overview', 'image', 'features', 'price'].includes(key))
                            .map(([key, value]) => {
                                // 1. Guard against undefined or the Icon component itself
                                if (value === undefined || typeof value === 'function') return null;

                                return (
                                    <div key={key} className="rounded-2xl bg-white/5 border border-white/10 p-6 backdrop-blur hover:bg-white/10 transition">
                                        <p className="text-xs uppercase tracking-widest text-slate-400 mb-2">
                                            {key.replace(/_/g, " ")}
                                        </p>
                                        <p className="text-xl font-semibold text-white">
                                            {/* 2. Explicitly handle arrays vs strings for ReactNode compatibility */}
                                            {Array.isArray(value) ? value.join(", ") : String(value)}
                                        </p>
                                    </div>
                                );
                            })}
                    </div>
                </div>
            </section>

            {/* FEATURES & BENEFITS */}
            <section className="relative z-10 py-28">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="grid md:grid-cols-2 gap-20">
                        {/* FEATURES */}
                        <div>
                            <h2 className="text-3xl font-bold text-white mb-10">
                                Key Features
                            </h2>
                            <div className="space-y-4">
                                {(service.features as string[] || []).map((f, i) => (
                                    <div key={i} className="...">
                                        <div className="...">
                                            <Check className="w-4 h-4" />
                                        </div>
                                        <p className="text-slate-200">{f}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* BENEFITS */}
                        <div>
                            <h2 className="text-3xl font-bold text-white mb-10">
                                Benefits
                            </h2>
                            <div className="space-y-4">
                                {(service.features as string[] || []).map((b, i) => (
                                    <div
                                        key={i}
                                        className="p-5 rounded-2xl bg-gradient-to-r from-blue-900/30 to-transparent border border-white/10"
                                    >
                                        <p className="text-slate-200">{b}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FINAL CTA */}
            <section className="relative z-10 pb-28">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="relative rounded-3xl bg-gradient-to-r from-blue-600 to-cyan-600 p-14 md:p-20 text-center overflow-hidden">
                        <div className="absolute inset-0 bg-[url('/noise.webp')] opacity-20 mix-blend-overlay" />
                        <div className="absolute -top-24 -left-24 w-72 h-72 bg-white/30 blur-3xl rounded-full" />

                        <div className="relative space-y-8 max-w-2xl mx-auto">
                            <h2 className="text-4xl font-bold text-white">
                                Ready to power your future?
                            </h2>
                            <p className="text-blue-100 text-lg">
                                Get a personalized solar & energy solution designed for your needs.
                            </p>
                            <Link href="/#contact">
                                <Button
                                    size="lg"
                                    className="rounded-full px-10 h-14 bg-white text-blue-700 hover:bg-blue-50 font-semibold shadow-xl"
                                >
                                    Book Free Consultation
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )

}