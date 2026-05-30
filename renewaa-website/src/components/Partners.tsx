"use client"

import Image from "next/image"

export default function Partners() {
  const partners = [
    { name: "CTC", logo: "/partners/CTC.webp" },
    { name: "DEEP TECH", logo: "/partners/DEEP_TECH.webp" },
    { name: "DESO", logo: "/partners/DESO.webp" },
    { name: "FERENTINO", logo: "/partners/FERENTINO.webp" },
    { name: "Laughfs", logo: "/partners/laughfs.webp" },
    { name: "OREL", logo: "/partners/OREL.webp" },
    { name: "IDEAL LANKA", logo: "/partners/IDEAL_LANKA.webp" },
    { name: "FIRE x", logo: "/partners/FIRE_x.webp" },
    { name: "Global GIS", logo: "/partners/Global_GIS.webp" },
    { name: "GRI", logo: "/partners/GRI.webp" },
    { name: "JITI", logo: "/partners/JITI.webp" },
    { name: "PON", logo: "/partners/PON.webp" },
    { name: "ROYAL COLOMBO GOLF CLUB", logo: "/partners/ROYAL_COLOMBO_GOLF_CLUB.webp" },
    { name: "Windforce", logo: "/partners/windforce.webp" },
    { name: "DCSL LANKA", logo: "/partners/DCSL_LANKA.webp" },
  ]

  return (
    <section id="partners" className="py-12 bg-gradient-to-r from-slate-900/50 via-blue-900/30 to-slate-900/50 backdrop-blur-sm border-y border-blue-500/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">Trusted Partners</h2>
          <p className="text-blue-200">Working with industry leaders to deliver excellence</p>
        </div>

        <div className="relative overflow-hidden">
          {/* Gradient overlays for smooth fade effect */}
          <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-slate-900 to-transparent z-10"></div>
          <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-slate-900 to-transparent z-10"></div>

          {/* Animated logo strip */}
          <div className="flex animate-scroll-left">
            {/* First set of logos */}
            <div className="flex items-center space-x-12 min-w-max">
              {partners.map((partner, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-blue-500/20 hover:bg-white/20 transition-all duration-300 min-w-[160px] h-20"
                >
                  <Image
                    src={partner.logo || "/partners/partner-placeholder.webp"}
                    alt={partner.name}
                    priority={true}
                    width={120}
                    height={60}
                    className="max-h-12 max-w-28"
                  />
                </div>
              ))}
            </div>

            {/* Duplicate set for seamless loop */}
            <div className="flex items-center space-x-12 min-w-max ml-12">
              {partners.map((partner, index) => (
                <div
                  key={`duplicate-${index}`}
                  className="flex items-center justify-center p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-blue-500/20 hover:bg-white/20 transition-all duration-300 min-w-[160px] h-20"
                >
                  <Image
                    src={partner.logo || "/partners/partner-placeholder.webp"}
                    alt={partner.name}
                    priority={true}
                    width={120}
                    height={60}
                    className="max-h-12 max-w-28 object-contain filter brightness-0 invert opacity-70 hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        
      </div>
    </section>
  )
}
