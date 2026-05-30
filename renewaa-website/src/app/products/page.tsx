"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { products } from "@/lib/products"

export default function ProductPage() {
    return (
        <main className="relative mt-16 min-h-screen overflow-x-hidden bg-slate-950">
            {/* Background Decorative Elements */}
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
                            ⚡ Our Products
                        </span>

                        <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-white via-blue-100 to-cyan-200 bg-clip-text text-transparent pb-6">
                            Revolutionary Energy Tech
                        </h1>

                        <p className="max-w-2xl mx-auto text-white/70 text-base md:text-lg">
                            Explore Renewaa&apos;s flagship lithium solutions and sustainable
                            technology designed for the future of energy.
                        </p>
                    </div>
                </section>

                <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                        {products.map((product, _index) => (
                            <Card
                                key={product.slug}
                                className="group bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 overflow-hidden"
                            >
                                {/* Product Image */}
                                <div className="relative h-48 overflow-hidden">
                                    <Image
                                        src={product.image || "/placeholder.svg"}
                                        alt={product.title}
                                        priority={true}
                                        height={300}
                                        width={400}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent"></div>
                                    <div className="absolute top-4 left-4 w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl flex items-center justify-center shadow-2xl">
                                        <product.icon className="h-6 w-6 text-white" />
                                    </div>
                                </div>

                                <CardHeader className="pb-4">
                                    <div className="flex justify-between items-start">
                                        <CardTitle className="text-2xl font-bold text-white group-hover:text-blue-200 transition-colors">
                                            {product.title}
                                        </CardTitle>
                                    </div>
                                </CardHeader>

                                <CardContent className="space-y-4">
                                    <CardDescription className="text-blue-200 text-base leading-relaxed line-clamp-2">
                                        {product.description}
                                    </CardDescription>

                                    {/* Features List */}
                                    <div className="hidden sm:grid space-y-2">
                                        {product.features.slice(0, 4).map((feature, idx) => (
                                            <div key={idx} className="flex items-center space-x-2">
                                                <div className="w-1.5 h-1.5 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full"></div>
                                                <span className="text-blue-100/90 text-sm">{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Dynamic Price Action Button */}
                                    <Link href={`/products/${product.slug}`} className="block">
                                        <Button
                                            variant="ghost"
                                            className="w-full mt-4 text-blue-200 hover:text-white hover:bg-blue-600/20 border border-blue-400/30 hover:border-blue-300/50 group/btn"
                                        >
                                            {product.price}
                                            <ArrowRight className="ml-2 h-4 w-4 opacity-0 group-hover/btn:opacity-100 group-hover/btn:translate-x-1 transition-all" />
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