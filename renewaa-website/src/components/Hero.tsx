"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Phone, Mail, Zap } from "lucide-react"
import StatsSection from "./StatsSection"
import Carousel from "./ui/carousel"
import Link from "next/link"
import Partners from "./Partners"
import { slides } from "@/lib/hero"

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen overflow-hidden">
      {/* Background with blur effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900"></div>
      <div className="absolute inset-0 bg-[url('/noise.webp')] opacity-10 mix-blend-overlay"></div>

      {/* Floating 3D elements */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full opacity-10 blur-3xl animate-float"></div>
      <div
        className="absolute bottom-40 left-20 w-24 h-24 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full opacity-20 blur-2xl animate-float"
        style={{ animationDelay: "2s" }}
      ></div>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12 pt-20 lg:pt-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <div className="space-y-8 z-50">
            <div className="space-y-6">
              {/* Highlight Badge */}
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/10 backdrop-blur-md border border-blue-500/30">
                <Zap className="h-4 w-4 text-cyan-400 mr-2" />
                <span className="text-blue-100 text-sm font-semibold tracking-wide uppercase">
                  Sri Lanka&apos;s Lithium Battery Specialists
                </span>
              </div>

              {/* SEO Optimized H1 - Highlighting Lithium */}
              <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight tracking-tight">
                <span className="bg-gradient-to-r from-white via-blue-50 to-blue-200 bg-clip-text text-transparent">
                 Lithium Battery Packs & Solar Systems
                </span>
                <br />
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  in Sri Lanka
                </span>
              </h1>

              {/* Keyword-rich Description */}
              <p className="text-xl text-blue-100/80 leading-relaxed max-w-2xl">
                Providing expert <strong>forklift repair, lithium EV battery upgrades, and reliable solar system installations</strong> across
                <strong>Colombo and all of Sri Lanka. </strong> 
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-5">
              <Link href="/products" passHref>
                <button
                  className="group flex items-center justify-center bg-blue-600 hover:bg-blue-500 text-white text-lg font-bold px-8 py-4 rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all duration-300 transform hover:-translate-y-1"
                >
                  Browse Lithium Packs
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>

              <Link href="/services" passHref>
                <button
                  className="group flex items-center justify-center text-lg font-bold px-8 py-4 rounded-xl bg-white/5 backdrop-blur-md border border-white/20 text-white hover:bg-white/10 transition-all duration-300"
                >
                  Services
                </button>
              </Link>
            </div>

            {/* Quick Contact & Trust Signals */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-4">
              <div 
                className="flex items-center space-x-3 text-blue-200/70 hover:text-white transition-colors cursor-pointer"
                onClick={() => window.open("tel:+94743020154")}
              >
                <Phone className="h-5 w-5 text-cyan-400" />
                <span className="font-medium">+94 743 020 154</span>
              </div>
              <div className="hidden sm:block h-1 w-1 rounded-full bg-blue-500/50"></div>
              <div 
                className="flex items-center space-x-3 text-blue-200/70 hover:text-white transition-colors cursor-pointer"
                onClick={() => window.open("mailto:info@renewaa.com")}
              >
                <Mail className="h-5 w-5 text-cyan-400" />
                <span className="font-medium">info@renewaa.com</span>
              </div>
            </div>
          </div>

          {/* Right Content - Visual Carousel */}
          <div className="relative">
            {/* Subtle glow behind carousel */}
            <div className="absolute -inset-4 bg-blue-500/20 rounded-full blur-3xl"></div>
            <div className="relative z-10 mb-12 lg:mb-0">
              <Carousel slides={slides} />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 hidden md:flex flex-col items-center gap-2 opacity-50">
          <div className="w-[1px] h-12 bg-gradient-to-b from-blue-500 to-transparent"></div>
        </div>
      </div>

      {/* Bottom Components */}
      <StatsSection />
      <Partners />
    </section>
  )
}