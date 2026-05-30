"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, ExternalLink, MapPin, Zap } from "lucide-react"
import ProjectDetail from "./Project-Detail"
import { useState } from "react"
import { projects } from "@/lib/projects"
import Image from "next/image"
import Link from "next/link"

export default function Portfolio() {
    const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null)

    return (
        <>
            <section
                id="portfolio"
                aria-labelledby="portfolio-heading"
                className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 relative overflow-hidden"
            >
                {/* Background elements - Aria hidden for SEO clarity */}
                <div className="absolute inset-0 bg-[url('/placeholder.svg?height=1080&width=1920')] opacity-5" aria-hidden="true"></div>
                <div className="absolute top-40 right-10 w-80 h-80 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl" aria-hidden="true"></div>
                <div className="absolute bottom-20 left-10 w-64 h-64 bg-gradient-to-r from-blue-400/10 to-blue-600/10 rounded-full blur-2xl" aria-hidden="true"></div>

                <div className="container mx-auto px-6 lg:px-12 relative z-10">
                    <header className="text-center mb-20">
                        <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-md border border-blue-400/30 mb-6">
                            <span className="text-blue-200 text-sm font-medium">🏗️ Our Industrial Portfolio</span>
                        </div>
                        <h2 id="portfolio-heading" className="text-5xl font-bold bg-gradient-to-r from-white via-blue-100 to-cyan-200 bg-clip-text text-transparent mb-6 pb-2">
                            Renewable Energy Innovation in Action
                        </h2>
                        <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
                            Discover how Renewaa is transforming industries across Sri Lanka with <b>high-capacity solar installations</b> and <b>advanced energy storage systems</b>.
                        </p>
                    </header>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project, index) => (
                            <article
                                key={index}
                                /* FIX: Added rounded-2xl to the article container */
                                className={`group bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 overflow-hidden rounded-2xl
                                ${index >= 3 ? "hidden lg:block" : "block"}`}
                            >
                                <Card className="bg-transparent border-none shadow-none h-full">
                                    {/* Project Image - FIX: Added rounded-t-2xl to ensure top corners are rounded */}
                                    <div className="relative h-48 overflow-hidden">
                                        <Image
                                            src={project.image || "/placeholder.svg"}
                                            alt={`${project.title} - Solar Project in ${project.location || 'Sri Lanka'}`}
                                            priority={true}
                                            height={300}
                                            width={500}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent"></div>

                                        {/* Year badge */}
                                        <div className="absolute top-4 right-4 px-3 py-1 bg-gradient-to-r from-blue-600 to-blue-800 rounded-full text-white text-sm font-medium">
                                            {project.year}
                                        </div>

                                        {/* Capacity badge */}
                                        <div className="absolute bottom-4 left-4 flex items-center space-x-2 px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full">
                                            <Zap className="h-4 w-4 text-yellow-400" aria-hidden="true" />
                                            <span className="text-white text-sm font-medium">{project.capacity} Output</span>
                                        </div>
                                    </div>

                                    <CardContent className="p-6 space-y-4">
                                        <div>
                                            <h3 className="text-xl font-bold text-white group-hover:text-blue-200 transition-colors mb-2">
                                                {project.title}
                                            </h3>
                                            <div className="flex items-center space-x-2 text-blue-300 mb-3">
                                                {project.location && (
                                                    <div className="flex gap-x-2 items-center">
                                                        <MapPin className="h-4 w-4" aria-hidden="true" />
                                                        <span className="text-sm font-medium">{project.location}</span>
                                                    </div>
                                                )}
                                            </div>
                                            <p className="text-blue-200 text-sm leading-relaxed line-clamp-3">
                                                {project.description}
                                            </p>
                                        </div>

                                        <Button
                                            variant="ghost"
                                            /* FIX: Added rounded-xl to button for design consistency */
                                            className="w-full text-blue-200 hover:text-white hover:bg-blue-600/20 border border-blue-400/30 hover:border-blue-300/50 group/btn rounded-xl"
                                            onClick={() => setSelectedProject(project)}
                                            aria-label={`View technical details for ${project.title}`}
                                        >
                                            View Technical Details
                                            <ExternalLink className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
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
                            <Link href="/portfolio">
                                Explore All Case Studies
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>
            
            {selectedProject && (
                <ProjectDetail 
                    project={selectedProject} 
                    isOpen={!!selectedProject} 
                    onClose={() => setSelectedProject(null)} 
                />
            )}
        </>
    )
}