"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Zap,
  Calendar,
  MapPin,
  BatteryCharging,
  Wrench,
  Timer,
  Gauge,
  Leaf,
  Fuel,
  Cloud,
  PiggyBank,
  Tag,
  X,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ProjectDetailProps {
  project: {
    title: string
    location: string
    capacity: string
    image: string
    description: string
    year: string
    client?: string
    cb1: string
    cb2: string
    cb3: string
    cb4: string
    description2?: string
    NoofConversionsDone?: string
    BatteryLifespan?: string
    Maintenance?: string
    ChargingTime?: string
    RunTime?: string
    Range?: string
    TreesEquivalent?: string
    SavingOnFuel?: string
    co2Reduction?: string
    savings?: string
    category?: string
  } | null // Allow null here
  isOpen: boolean
  onClose: () => void
}

export default function ProjectDetail({ project, isOpen, onClose }: ProjectDetailProps) {
  // CRITICAL FIX: Safety check must be the very first thing.
  // This prevents the code below from running if project is null.
  if (!isOpen || !project) return null;

  // Now that we are past the check, project is guaranteed to exist.
  const phoneNumber = "94743020154"
  const message = `Hello Renewaa Team! I'm interested in a professional technical consultation regarding the ${project.title} project.`
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

  const projectStats = [
    { icon: Zap, label: "System Capacity", value: project.capacity },
    { icon: MapPin, label: "Client Partner", value: project.client },
    { icon: Calendar, label: "Total Conversions", value: project.NoofConversionsDone },
    { icon: BatteryCharging, label: "Battery Lifespan", value: project.BatteryLifespan },
    { icon: Wrench, label: "Maintenance Protocol", value: project.Maintenance },
    { icon: Timer, label: "Full Charge Time", value: project.ChargingTime },
    { icon: Timer, label: "Operational Runtime", value: project.RunTime },
    { icon: Gauge, label: "Operational Range", value: project.Range },
    { icon: Leaf, label: "Environmental Impact", value: project.TreesEquivalent },
    { icon: Fuel, label: "Fuel Cost Savings", value: project.SavingOnFuel },
    { icon: Cloud, label: "CO₂ Emission Reduction", value: project.co2Reduction },
    { icon: PiggyBank, label: "Financial Savings", value: project.savings },
    { icon: Tag, label: "Project Category", value: project.category },
  ];

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <article className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 rounded-2xl border border-blue-400/30 max-w-6xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <header className="relative p-6 border-b border-blue-400/20">
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="absolute top-4 right-4 text-blue-200 hover:text-white hover:bg-blue-600/20"
          >
            <X className="h-6 w-6" />
          </Button>

          <div>
            <h2 id="modal-title" className="text-3xl font-bold bg-gradient-to-r from-white via-blue-100 to-cyan-200 bg-clip-text text-transparent mb-2">
              {project.title}
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-blue-200 text-sm">
              {project.location && (
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <address className="not-italic">{project.location}</address>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>Completed {project.year}</span>
              </div>
            </div>
          </div>
        </header>

        <div className="p-6 space-y-8">
          <section className="relative h-80 rounded-xl overflow-hidden">
            <Image 
              src={project.image || "/placeholder.svg"} 
              alt={project.title} 
              priority={true}
              fill 
              className="object-cover" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 text-white text-lg">
              {project.description}
            </div>
          </section>

          <div className="grid lg:grid-cols-2 gap-8">
            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center gap-2">
                   <ShieldCheck className="w-5 h-5 text-blue-400" />
                   Technical Specifications
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {projectStats.filter(s => s.value).map((stat, i) => (
                  <div key={i} className="p-3 bg-blue-500/10 rounded-lg flex items-center gap-3">
                    <stat.icon className="w-5 h-5 text-blue-400 shrink-0" />
                    <div>
                      <p className="text-blue-300 text-xs uppercase tracking-wider">{stat.label}</p>
                      <p className="text-white font-medium">{stat.value}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-600/10 to-cyan-600/10 border-white/10">
              <CardHeader>
                <CardTitle className="text-white text-lg">Client Benefits</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[project.cb1, project.cb2, project.cb3, project.cb4].map((benefit, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-green-500/5 rounded-xl border border-green-500/10">
                    <Zap className="w-4 h-4 text-green-400 shrink-0 mt-1" />
                    <span className="text-blue-100 text-sm">{benefit}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {project.description2 && (
            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-white text-lg">Implementation Case Study</CardTitle>
              </CardHeader>
              <CardContent className="text-blue-100/80 leading-relaxed">
                {project.description2}
              </CardContent>
            </Card>
          )}

          <footer className="pt-4 text-center">
            <p className="text-blue-300 text-sm mb-4">Ready for a technical assessment?</p>
            <Button asChild className="rounded-full bg-blue-600 hover:bg-blue-500 text-white px-8 h-12 transition-all transform hover:scale-105">
              <Link href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                Request Technical Consultation
              </Link>
            </Button>
          </footer>
        </div>
      </article>
    </div>
  )
}