"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import ProductDetail from "./Product-Detail"
import Image from "next/image"
import Link from "next/link"
import { Product, products } from "@/lib/products"

export default function Products() {
  // const [selectedProduct, setSelectedProduct] = useState<(typeof products)[number] | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <>
      <section
        id="products"
        aria-labelledby="products-heading"
        className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=1080&width=1920')] opacity-5" aria-hidden="true"></div>
        <div className="absolute top-40 right-20 w-64 h-64 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl" aria-hidden="true"></div>
        <div className="absolute bottom-40 left-20 w-48 h-48 bg-gradient-to-r from-blue-400/20 to-blue-600/20 rounded-full blur-2xl" aria-hidden="true"></div>

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <header className="text-center mb-20">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-md border border-blue-400/30 mb-6">
              <span className="text-blue-200 text-sm font-medium">⚡ Our Energy Products</span>
            </div>
            <h2 id="products-heading" className="text-5xl font-bold bg-gradient-to-r from-white via-blue-100 to-cyan-200 bg-clip-text text-transparent mb-6 pb-2">
              Advanced Lithium & Solar Technology
            </h2>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
              Explore the best <strong>Sri Lankan battery prices</strong> and sustainable 
              energy solutions engineered for industrial and residential efficiency.
            </p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <article
                key={product.slug || index}
                className={`group bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 rounded-2xl overflow-hidden 
                  ${index >= 3 ? "hidden lg:block" : "block"}`}
              >
                <Card className="bg-transparent border-none shadow-none">
                  {/* FIX: Added rounded-t-2xl to the image container */}
                  <div className="relative h-48 overflow-hidden rounded-t-2xl">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={`${product.title} - High Performance Energy Solution Renewaa`}
                      priority={true}
                      height={300}
                      width={400}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent"></div>
                    <div className="absolute top-4 left-4 w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl flex items-center justify-center shadow-2xl">
                      <product.icon className="h-6 w-6 text-white" aria-hidden="true" />
                    </div>
                  </div>

                  <CardHeader className="pb-4">
                    <CardTitle className="text-xl text-white group-hover:text-blue-200 transition-colors">
                      <Link href={`/products/${product.slug}`} className="hover:underline">
                        {product.title}
                      </Link>
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <CardDescription className="text-blue-200 text-base leading-relaxed line-clamp-2">
                      {product.description}
                    </CardDescription>

                    <Button
                      asChild
                      variant="ghost"
                      className="w-full mt-4 text-blue-200 hover:text-white hover:bg-blue-600/20 border border-blue-400/30 hover:border-blue-300/50 group/btn rounded-xl"
                    >
                      <Link href={`/products/${product.slug}`} aria-label={`Learn more about ${product.title}`}>
                        Explore Details
                        <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </article>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Button
              asChild
              size="lg"
              className="rounded-full px-8 py-6 text-lg bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 shadow-[0_0_20px_-5px_rgba(37,99,235,0.5)] transition-all hover:-translate-y-0.5"
            >
              <Link href="/products">
                View All Energy Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {selectedProduct && (
        <ProductDetail 
          product={selectedProduct} 
          isOpen={!!selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </>
  )
}