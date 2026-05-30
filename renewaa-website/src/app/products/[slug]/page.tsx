import Link from "next/link"
import { Check, ArrowLeft, ArrowRight, Zap, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { products } from "@/lib/products"
import { Metadata } from "next"

interface PageProps {
    params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
    return products.map((product) => ({
        slug: product.slug,
    }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params
    const product = products.find((p) => p.slug === slug)

    return {
        title: `${product?.title || 'Product'} | Sri Lankan Battery Price & Specs | Renewaa`,
        description: product?.description || "High-quality lithium battery solutions in Sri Lanka.",
        alternates: {
            canonical: `https://renewaa.com/products/${slug}`,
        },
    }
}

export default async function ProductDetailPage({ params }: PageProps) {
    const { slug } = await params
    const product = products.find((p) => p.slug === slug)

    if (!product) {
        return (
            <main className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-center p-4">
                <h1 className="text-4xl font-bold text-white mb-4">Product Not Found</h1>
                <Link href="/service">
                    <Button variant="outline" className="text-white border-white/20 hover:bg-white/10">
                        Back to Products
                    </Button>
                </Link>
            </main>
        )
    }

    // Define WhatsApp details for the Link
    const phoneNumber = "94743020154"
    const message = `Hello! I would like to get a quote for the ${product.title} requirements.`
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

    return (
        <main className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 relative overflow-x-hidden selection:bg-blue-500/30">
            <div className="pointer-events-none fixed inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-cyan-500/10 to-transparent" />
                <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-blue-500/20 blur-[140px] rounded-full -translate-y-1/3 translate-x-1/3" />
                <div className="absolute bottom-0 left-0 w-[700px] h-[700px] bg-cyan-400/20 blur-[140px] rounded-full translate-y-1/3 -translate-x-1/3" />
            </div>

            <div className="relative z-10 container mx-auto px-6 lg:px-12 pt-10">
                <Link href="/service">
                    <Button variant="ghost" className="group text-slate-400 hover:text-white hover:bg-white/5 pl-2">
                        <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
                        Back to Products
                    </Button>
                </Link>
            </div>

            {/* HERO SECTION */}
            <section className="relative z-10 py-16 lg:py-24">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="relative group">
                            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-600 to-cyan-600 blur opacity-30 group-hover:opacity-50 transition" />
                            <div className="relative rounded-3xl overflow-hidden aspect-square border border-white/10 shadow-2xl bg-slate-900">
                                <Image
                                    src={product.image}
                                    alt={`Renewaa ${product.title} - Get the best Sri Lankan battery price`}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    priority={true}
                                    height={600}
                                    width={600}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                            </div>
                            <div className="absolute -bottom-6 -right-6 w-20 h-20 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center shadow-xl">
                                <product.icon className="w-9 h-9 text-blue-400" />
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div>
                                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6 uppercase tracking-wider">
                                    <Zap className="w-4 h-4" />
                                    Premium Sri Lankan Energy Solution
                                </span>
                                <h1 className="text-5xl lg:text-7xl font-extrabold text-white tracking-tight">
                                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">
                                        {product.title}
                                    </span>
                                </h1>
                                <p className="mt-6 text-xl text-slate-300 leading-relaxed max-w-xl">
                                    {product.description}
                                </p>
                            </div>

                            {/* <div className="flex flex-wrap gap-4 pt-4">
                                <Link href={whatsappUrl} target="_blank">
                                    <Button size="lg" className="rounded-full px-10 h-14 bg-blue-600 hover:bg-blue-500 text-white shadow-lg transition">
                                        Request Quotation
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </Link>
                                <div className="flex items-center px-6 h-14 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 font-bold border-dashed">
                                    {product.price}
                                </div>
                            </div> */}
                            <div className="flex flex-col gap-6 pt-6">
                                <div className="inline-flex items-center w-fit px-4 py-2 rounded-xl bg-blue-500/10 border border-blue-500/20 backdrop-blur-md">
                                    <span className="text-xs font-medium text-blue-400 uppercase tracking-widest mr-3 border-r border-blue-500/20 pr-3">
                                        Estimated Price
                                    </span>
                                    <span className="text-xl font-bold text-white tracking-tight">
                                        {product.price}
                                    </span>
                                </div>

                                <div className="flex flex-wrap items-center gap-4">
                                    <Link href={whatsappUrl} target="_blank" className="flex-1 sm:flex-none">
                                        <Button
                                            size="lg"
                                            className="w-full sm:w-auto rounded-2xl px-8 h-14 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all duration-300 hover:scale-[1.02] active:scale-95 group cursor-pointer"
                                        >
                                            <span className="font-bold tracking-wide">Request Quotation</span>
                                            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                                        </Button>
                                    </Link>

                                    {product.catalogUrl && (
                                        <a
                                            href={product.catalogUrl}
                                            download
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 sm:flex-none"
                                        >
                                            <Button
                                                size="lg"
                                                variant="outline"
                                                className="w-full sm:w-auto rounded-2xl px-8 h-14 border-white/10 bg-white/5 text-slate-200 hover:bg-white/10 hover:text-white transition-all backdrop-blur-sm group cursor-pointer"
                                            >
                                                <ShieldCheck className="mr-2 h-5 w-5 text-blue-400 transition-colors group-hover:text-cyan-400" />
                                                <span className="font-semibold">Technical Specs</span>
                                            </Button>
                                        </a>
                                    )}
                                </div>

                                {/* Trust Indicator */}
                                <p className="text-xs text-slate-500 flex items-center gap-2 px-1">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                    Official Renewaa Warranty Included
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* TECHNICAL SPECIFICATIONS GRID */}
            <section className="relative z-10 py-16 bg-white/[0.02] border-y border-white/5 backdrop-blur-sm">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="flex items-center gap-3 mb-10 justify-center">
                        <ShieldCheck className="text-blue-400 w-5 h-5" />
                        <h2 className="text-sm font-bold text-blue-400 uppercase tracking-[0.2em]">Verified Technical Specifications</h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {Object.entries(product.specs).map(([key, value]) => (
                            <div key={key} className="flex flex-col p-6 rounded-2xl bg-slate-900/50 border border-white/10 transition hover:border-blue-500/30 group">
                                <span className="text-xs font-medium text-slate-500 uppercase tracking-widest mb-2 group-hover:text-blue-400 transition-colors">
                                    {key.replace(/([A-Z])/g, " $1")}
                                </span>
                                <span className="text-lg font-semibold text-white">
                                    {value}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* PERFORMANCE & SEO CONTENT */}
            <section className="relative z-10 py-24">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="grid md:grid-cols-2 gap-16">
                        <div>
                            <h2 className="text-3xl font-bold text-white mb-8">Performance Features</h2>
                            <div className="space-y-4">
                                {product.features.map((feature, i) => (
                                    <div key={i} className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition">
                                        <div className="mt-1 p-1.5 rounded-lg bg-blue-500/20 text-blue-400 shrink-0">
                                            <Check className="w-4 h-4" />
                                        </div>
                                        <p className="text-slate-200 leading-relaxed">{feature}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-col justify-center">
                            <div className="p-10 rounded-3xl bg-gradient-to-br from-blue-600/10 to-transparent border border-white/10">
                                <h3 className="text-2xl font-bold text-white mb-6">Market-Leading Value</h3>
                                <p className="text-slate-300 leading-relaxed mb-6">
                                    When looking for the best <strong>Sri Lankan battery price</strong>, Renewaa&apos;s {product.title} stands out by offering the perfect balance of EVE Prismatic cell longevity and localized engineering. Our solutions are optimized for the unique power fluctuations and environmental conditions of Sri Lanka.
                                </p>
                                <div className="text-xs text-slate-500 italic mt-4">
                                    Target Tags: {product.keywords}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA SECTION */}
            <section className="relative z-10 pb-24">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="relative rounded-3xl bg-gradient-to-r from-blue-600 to-cyan-600 p-12 md:p-20 text-center overflow-hidden">
                        <div className="relative z-10 space-y-8 max-w-2xl mx-auto">
                            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                                Power Your Future with {product.title}
                            </h2>
                            <p className="text-blue-100 text-lg">
                                Inquire today for the most up-to-date Sri Lankan battery price and custom sizing for your project.
                            </p>
                            <Link href={whatsappUrl} target="_blank">
                                <Button size="lg" className="rounded-full px-12 h-16 bg-white text-blue-700 hover:bg-blue-50 font-bold shadow-2xl text-lg">
                                    Get Price via WhatsApp
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}