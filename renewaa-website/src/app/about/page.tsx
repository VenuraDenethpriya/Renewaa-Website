import Team from "@/components/Team"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Zap, Globe, Users, Lightbulb, Leaf, Battery, ShieldCheck } from "lucide-react"
import Image from "next/image"

export const metadata = {
  title: "About Renewaa | Leading Solar & Lithium Battery Solutions in Sri Lanka",
  description: "Discover Renewaa: Sri Lanka's leader in lithium battery technology and solar solutions. Explore our journey in pioneering sustainable energy storage for a cleaner future.",
  alternates: {
    canonical: "https://renewaa.com/about",
  },
  keywords: [
    "Renewaa about us",
    "lithium battery technology Sri Lanka",
    "solar energy solutions Sri Lanka",
    "sustainable energy storage",
    "Renewaa company story",
    "Renewaa vision and mission",
    "Renewaa core values",
    "Renewaa team",
  ],
};

export default function AboutPage() {
    const values = [
        {
            icon: Lightbulb,
            title: "Innovation",
            description: "Pioneering cutting-edge lithium battery technology and redefining energy storage possibilities for global industries.",
        },
        {
            icon: ShieldCheck,
            title: "Reliability",
            description: "Engineering solutions for longevity and superior performance, backed by rigorous industry standards and expert support.",
        },
        {
            icon: Leaf,
            title: "Sustainability",
            description: "Committed to environmental stewardship by harnessing renewable resources to create a cleaner, greener future.",
        },
        {
            icon: Users,
            title: "Collaboration",
            description: "Fostering a culture of mutual success by working closely with customers, suppliers, and stakeholders.",
        },
    ]

    const stats = [
        { number: "480+", label: "Successful Projects", icon: Zap },
        { number: "5+ Years", label: "Product Warranty", icon: Award },
        { number: "24/7", label: "Smart Monitoring", icon: Globe },
        { number: "Leading", label: "LFP Technology", icon: Battery },
    ]

    return (
        <main className="min-h-screen bg-gradient-to-b from-slate-950 via-blue-950 to-slate-950">
            {/* Hero Section */}
            <section className="pt-32 pb-20 px-4 relative overflow-hidden">
                <div className="max-w-5xl mx-auto relative z-10 text-center space-y-8">
                    <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/10 backdrop-blur-md border border-blue-400/30">
                        <span className="text-blue-200 text-sm font-medium">⚡ Smartly Energized Future</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white via-blue-100 to-cyan-200 bg-clip-text text-transparent">
                        About Renewaa Energy
                    </h1>

                    <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
                        Renewaa Private Limited is a leading provider of <b>sustainable energy solutions in Sri Lanka</b>, 
                        specializing in state-of-the-art <b>lithium battery storage</b> and renewable generation technologies.
                    </p>
                </div>
            </section>

            {/* Company Story Section */}
            <section className="py-16 px-4 relative">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h2 className="text-4xl font-bold text-white">Our Story & Expertise</h2>
                        <div className="space-y-4 text-blue-100/80 leading-relaxed text-lg">
                            <p>
                                While we initially pioneered cutting-edge <b>lithium battery technology</b>, our expertise now spans a 
                                comprehensive range of renewable energy systems. We specialize in <b>solar on-grid, off-grid, 
                                and hybrid solutions</b>, as well as <b>wind power systems</b> designed for reliability and efficiency.
                            </p>
                            
                            <p>
                                Our approach combines state-of-the-art <b>energy storage</b> with renewable generation, empowering 
                                businesses and individuals to achieve complete <b>energy independence</b>. Engineered for 
                                longevity and <b>fast charging</b>, our solutions set the highest standards in the industry.
                            </p>
                        </div>
                    </div>
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                        <Image
                            src="/aboutus/About-us.webp"
                            alt="Renewaa Energy Renewable Solutions Sri Lanka"
                            className="relative rounded-2xl border border-white/10 w-full h-auto shadow-2xl"
                            priority={true}
                            width={600}
                            height={450}
                        />
                    </div>
                </div>
            </section>

            {/* Vision & Mission Section */}
            <section className="py-20 px-4 bg-white/[0.02] border-y border-white/5">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
                    <div className="space-y-4">
                        <h3 className="text-blue-400 font-semibold tracking-widest uppercase text-sm">Our Vision</h3>
                        <p className="text-2xl text-white font-medium leading-relaxed italic">
                            &quot;A world where <b>sustainable energy solutions</b> power progress and prosperity for all.&quot;
                        </p>
                    </div>
                    <div className="space-y-4 border-l border-blue-500/30 pl-8">
                        <h3 className="text-blue-400 font-semibold tracking-widest uppercase text-sm">Our Mission</h3>
                        <p className="text-lg text-blue-100/70 leading-relaxed">
                            To lead the charge in transforming <b>energy storage solutions</b> by pioneering innovative 
                             <b> lithium technology</b> that empowers individuals and redefines industrial possibilities.
                        </p>
                    </div>
                </div>
            </section>

            {/* Core Values Grid */}
            <section className="py-24 px-4">
                <div className="max-w-6xl mx-auto text-center mb-16">
                    <h2 className="text-4xl font-bold text-white mb-4">Why We Are Unique</h2>
                    <p className="text-blue-200">Driving excellence through innovation and customization</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                    {values.map((value, index) => (
                        <Card key={index} className="bg-white/5 backdrop-blur-sm border-white/10">
                            <CardContent className="p-6 space-y-4">
                                <div className="w-12 h-12 rounded-lg bg-blue-600/20 flex items-center justify-center">
                                    <value.icon className="w-6 h-6 text-blue-400" />
                                </div>
                                <h4 className="text-xl font-bold text-white">{value.title}</h4>
                                <p className="text-blue-100/60 text-sm leading-relaxed">{value.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Performance Stats */}
            <section className="py-16 px-4">
                <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center group">
                            <stat.icon className="w-8 h-8 text-blue-500 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                            <div className="text-3xl font-bold text-white mb-1">{stat.number}</div>
                            <div className="text-blue-300 text-sm">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Team Section */}
            <Team />
        </main>
    )
}