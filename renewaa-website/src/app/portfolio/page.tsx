"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, MapPin, Zap, ArrowRight } from "lucide-react"
import { useState } from "react"
import { projects } from "@/lib/projects"
import ProjectDetail from "@/components/Project-Detail"
import Image from "next/image"
import Link from "next/link"

export default function PortfolioPage() {
    const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)
    const phoneNumber = "94743020154"
    const consultMessage = "Hello Renewaa Team! I'm interested in a professional consultation regarding your energy solutions."
    const consultUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(consultMessage)}`

    return (
        <>
            <main className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 relative overflow-hidden">
                {/* Background elements */}
                <div className="absolute inset-0 bg-[url('/placeholder.svg?height=1080&width=1920')] opacity-5" aria-hidden="true"></div>
                <div className="absolute top-40 right-10 w-80 h-80 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl" aria-hidden="true"></div>
                <div className="absolute bottom-20 left-10 w-64 h-64 bg-gradient-to-r from-blue-400/10 to-blue-600/10 rounded-full blur-2xl" aria-hidden="true"></div>

                {/* Hero Section */}
                <section className="relative z-10 pt-32 pb-20 px-6 lg:px-12">
                    <div className="container mx-auto max-w-6xl">
                        <header className="text-center mb-16">
                            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-md border border-blue-400/30 mb-6">
                                <span className="text-blue-200 text-sm font-medium">🏗️ Portfolio</span>
                            </div>
                            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white via-blue-100 to-cyan-200 bg-clip-text text-transparent mb-6">
                                Our Success Stories
                            </h1>
                            <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
                                Explore our portfolio of successful solar installations across residential, commercial, and industrial
                                sectors. Each project represents our commitment to quality and sustainability.
                            </p>
                        </header>

                        {/* Portfolio Grid */}
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                            {projects.map((project, index) => (
                                <article
                                    key={index}
                                    className="group bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 overflow-hidden rounded-2xl cursor-pointer"
                                    onClick={() => setSelectedProject(project)}
                                >
                                    <div className="relative h-48 overflow-hidden rounded-t-2xl">
                                        <Image
                                            src={project.image || "/placeholder.svg"}
                                            alt={`${project.title} - Renewaa Project`}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            priority={true}
                                            height={400}
                                            width={600}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent"></div>
                                        <div className="absolute top-4 right-4 px-3 py-1 bg-gradient-to-r from-blue-600 to-blue-800 rounded-full text-white text-sm font-medium">
                                            {project.year}
                                        </div>
                                        <div className="absolute bottom-4 left-4 flex items-center space-x-2 px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full">
                                            <Zap className="h-4 w-4 text-yellow-400" />
                                            <span className="text-white text-sm font-medium">{project.capacity}</span>
                                        </div>
                                    </div>

                                    <CardContent className="p-6 space-y-4">
                                        <h3 className="text-xl font-bold text-white group-hover:text-blue-200 transition-colors">
                                            {project.title}
                                        </h3>
                                        <div className="flex items-center space-x-2 text-blue-300 text-sm">
                                            <MapPin className="h-4 w-4" />
                                            <span>{project.location}</span>
                                        </div>
                                        <p className="text-blue-200 text-sm line-clamp-2">{project.description}</p>
                                        <Button variant="ghost" className="w-full text-blue-200 border border-blue-400/30 rounded-xl hover:bg-blue-600/20">
                                            View Details
                                            <ExternalLink className="ml-2 h-4 w-4" />
                                        </Button>
                                    </CardContent>
                                </article>
                            ))}
                        </div>

                        {/* Call to Action */}
                        <div className="text-center">
                            <div className="inline-flex flex-col items-center space-y-6 p-8 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                                <h3 className="text-2xl font-bold text-white">Ready to Start Your Project?</h3>
                                <Button asChild className="bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-500 hover:to-blue-700 shadow-2xl px-8 py-3 rounded-xl">
                                    <Link href={consultUrl} target="_blank">
                                        Request Technical Consultation
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <ProjectDetail project={selectedProject} isOpen={!!selectedProject} onClose={() => setSelectedProject(null)} />
        </>
    )
}