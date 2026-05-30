"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { services } from "@/lib/services"
import Image from "next/image"
import { Button } from "@/components/ui/button"



export default function ServicesPage() {
    // const [selectedProduct, setSelectedProduct] = useState<(typeof services)[number] | null>(null)
    
    return (
        <main className="relative mt-16 min-h-screen overflow-x-hidden bg-slate-950">
            <div className="pointer-events-none fixed inset-0 z-0 h-full w-full">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-blue-500/20 to-transparent" />
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/20 blur-3xl rounded-full -translate-y-1/3 translate-x-1/3" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-400/20 blur-3xl rounded-full translate-y-1/3 -translate-x-1/3" />
                <div className="absolute inset-0 bg-[url('/noise.webp')] opacity-[0.03] mix-blend-soft-light" />
            </div>

            <div className="relative z-10">
                <section className="relative py-20">
                    <div className="max-w-7xl mx-auto px-4 text-center">
                        <span className="inline-block mb-4 px-4 py-1 text-sm font-semibold tracking-wide rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                           ⚡ Our Services
                        </span>

                        <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-white via-blue-100 to-cyan-200 bg-clip-text text-transparent pb-6">
                            Revolutionary Energy Tech
                        </h1>

                        <p className="max-w-2xl mx-auto text-white/70 text-base md:text-lg">
                            Explore the latest insights on solar energy, lithium battery solutions,
                            and sustainable technology shaping the future.
                        </p>
                    </div>
                </section>

                <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                        {services.map((service, index) => (
                            <Card
                                key={index}
                                className="group bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 overflow-hidden"
                            >
                                {/* Service Image */}
                                <div className="relative h-48 overflow-hidden">
                                    <Image
                                        src={service.image || "/placeholder.svg"}
                                        alt={service.title}
                                        priority={true}
                                        height={300}
                                        width={400}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent"></div>
                                    <div className="absolute top-4 left-4 w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl flex items-center justify-center shadow-2xl">
                                        <service.icon className="h-6 w-6 text-white" />
                                    </div>
                                </div>

                                <CardHeader className="pb-4">
                                    <CardTitle className="text-xl text-white group-hover:text-blue-200 transition-colors">
                                        {service.title}
                                    </CardTitle>
                                </CardHeader>

                                <CardContent className="space-y-4">
                                    <CardDescription className="text-blue-200 text-base leading-relaxed">
                                        {service.description}
                                    </CardDescription>

                                    <div className="hidden sm:grid space-y-2">
                                        {service.features.map((feature, idx) => (
                                            <div key={idx} className="flex items-center space-x-2">
                                                <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full"></div>
                                                <span className="text-blue-100 text-sm">{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <Link href={`/services/${service.slug}`}>
                                        <Button
                                            variant="ghost"
                                            className="w-full mt-4 text-blue-200 hover:text-white hover:bg-blue-600/20 border border-blue-400/30 hover:border-blue-300/50 group/btn"
                                        >
                                            Learn More
                                            <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                                        </Button>
                                    </Link>

                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    )
}