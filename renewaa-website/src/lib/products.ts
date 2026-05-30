import { Battery, Sun, Bike, Forklift, Layers, LucideIcon } from "lucide-react"

export interface Product {
  icon: LucideIcon;
  slug: string;
  title: string;
  description: string;
  overview: string;
  image: string;
  features: string[];
  specs: {
    capacities?: string;
    voltage?: string;
    cellBrand?: string;
    warranty?: string;
    installation?: string;
    cellType?: string;
    options?: string;
    communication?: string;
  };
  price: string;
  keywords: string;
  catalogUrl?: string;
}

export const products: Product[] = [
  {
    icon: Battery,
    slug: "solarflex-hybrid-solar-battery-system",
    title: "SolarFlex: Hybrid Solar Battery System",
    description: "Premium wall-mounted LFP storage. Discover the best Sri Lankan battery price for 48V solar backup solutions.",
    overview: "The SolarFlex series is our flagship wall-mounted solution designed specifically for modern Sri Lankan homes. By utilizing high-density EVE Prismatic cells, it offers a slim profile that doesn't sacrifice power, making it the ideal choice for aesthetic-conscious homeowners seeking reliable 48V backup.",
    image: "/products/solarflex-hybrid-solar-battery-system.webp",
    features: [
      "Space-saving wall-mounted installation",
      "High-performance EVE Prismatic cells",
      "Built-in smart BMS for safety",
      "LED status display",
      "Weather-proof design for durability"
    ],
    specs: {
      capacities: "100Ah, 150Ah, 200Ah (5000 Cycles)",
      voltage: "48V",
      cellBrand: "EVE Prismatic",
      warranty: "5 Years"
    },
    price: "Starting from LKR 304,500",
    keywords: "Solar battery, Wall mount battery, Weather proof, Space saving, Battery Backup",
    catalogUrl: "/products/catalogs/renewaa-solarflex-hybrid-solar-battery-specifications.pdf"  
  },
  {
    icon: Battery,
    slug: "ecocell-home-solar-storage",
    title: "EcoCell: Eco-Friendly Home Solar Storage",
    description: "Compact and portable floor-mounted lithium battery. Competitive Sri Lankan battery price for 12V, 24V, and 48V systems.",
    overview: "EcoCell represents the pinnacle of versatility in residential energy storage. Whether you need a small 12V setup for a cabin or a robust 48V system for a suburban home, EcoCell's portable floor-mounted design and Bluetooth monitoring provide ease of use and flexibility for any budget.",
    image: "/products/ecocell-home-solar-storage.webp",
    features: [
      "Bluetooth monitoring enabled",
      "Wide range of capacities up to 314Ah",
      "Portable and compact floor-mounted design",
      "EVE Prismatic LFP technology",
      "Optional LED display"
    ],
    specs: {
      capacities: "50Ah to 314Ah (Up to 10000 Cycles)",
      voltage: "12V, 24V, 48V",
      installation: "Floor mounted",
      warranty: "5 Years"
    },
    price: "Starting from LKR 68,500",
    keywords: "Battery Backup, Solar battery, Compact, Portable, Bluetooth",
    catalogUrl: "/products/catalogs/renewaa-ecocell-home-solar-energy-storage-data-sheet.pdf"
  },
  {
    icon: Battery,
    slug: "powervault-high-capacity-solar-energy-bank",
    title: "PowerVault: High-Capacity Solar Energy Bank",
    description: "High-capacity freestanding storage for large scale energy needs. Secure the best Sri Lankan battery price for high-demand solar.",
    overview: "Engineered for high-demand environments, the PowerVault is a powerhouse of energy storage. It features industrial-grade architecture and premium cells capable of up to 10,000 cycles, ensuring that commercial operations or large estates remain powered through the longest outages.",
    image: "/products/powervault-high-capacity-solar-energy-bank.webp",
    features: [
      "Designed for large-scale energy demand",
      "Freestanding robust architecture",
      "LED monitoring interface",
      "Premium EVE LFP cells (8000-10000 cycles)",
      "Built-in industrial smart BMS"
    ],
    specs: {
      capacities: "280Ah, 300Ah, 314Ah",
      voltage: "48V",
      cellType: "LFP Prismatic",
      warranty: "5 Years"
    },
    price: "Starting from LKR 524,500",
    keywords: "Large scale energy, High demand, Solar battery, Hybrid battery, Battery Backup",
    catalogUrl: "/products/catalogs/renewaa-powervault-high-capacity-lfp-storage-catalogue.pdf"
  },
  {
    icon: Sun,
    slug: "powerhub-all-in-one-solar-power-station",
    title: "PowerHub: All-in-one Solar Power Station",
    description: "All-in-one hybrid battery with built-in inverter. The leading choice for integrated Sri Lankan battery price packages.",
    overview: "PowerHub simplifies solar by combining a high-capacity lithium battery with a professional-grade hybrid inverter in one sleek unit. It eliminates complex wiring and compatibility issues, offering a plug-and-play experience that integrates seamlessly with top inverter brands like Deye and Growatt.",
    image: "/products/powerhub-all-in-one-solar-power-station.webp",
    features: [
      "Integrated 3kW/5kW hybrid inverters",
      "Supports Deye, Growatt, Solis & more",
      "10-year extended warranty on hybrid installs",
      "All-in-one compact energy solution",
      "Mainstream inverter communication"
    ],
    specs: {
      options: "3kW/2.5kWh or 5kW/5kWh",
      cellBrand: "EVE Prismatic",
      communication: "Mainstream Hybrid Brands",
      warranty: "Up to 10 Years"
    },
    price: "Contact for Quote",
    keywords: "Battery Backup, Hybrid battery, Built in inverter, All in one battery"
  },
  {
    icon: Forklift,
    slug: "loadmax-heavy-duty-lithium-forklift-battery",
    title: "LoadMax: Heavy-Duty Lithium Forklift Battery",
    description: "Industrial forklift lithium packs. Heavy-duty performance at a cost-effective Sri Lankan battery price.",
    overview: "Transition your logistics fleet to the future with LoadMax. Our forklift batteries provide rapid charging and zero maintenance, drastically reducing downtime compared to traditional lead-acid alternatives. Designed to withstand the rigors of 24/7 industrial operations.",
    image: "/products/loadmax-heavy-duty-lithium-forklift-battery.webp",
    features: [
      "High-capacity industrial LFP (up to 750Ah)",
      "Extreme durability for 24/7 logistics",
      "Zero maintenance requirement",
      "Custom fitment for electric forklifts",
      "Fast charging capability"
    ],
    specs: {
      capacities: "280Ah to 750Ah",
      voltage: "24V, 48V, 72V",
      cellBrand: "EVE",
      warranty: "5 Years"
    },
    price: "Contact for Quote",
    keywords: "Forklift battery, Lithium battery"
  },
  {
    icon: Bike,
    slug: "ecoride-long-range-electric-bicycle-battery",
    title: "EcoRide: Long-Range Electric Bicycle Battery",
    description: "Custom lithium packs for bikes and 3-wheelers. Reliable Sri Lankan battery price for urban mobility.",
    overview: "EcoRide brings high-end EVE Prismatic technology to the streets. Our custom-built packs are lightweight yet incredibly durable, designed to provide up to 100,000 km of reliable service for electric bicycles and three-wheelers navigating urban terrain.",
    image: "/products/ecoride-long-range-electric-bicycle-battery.webp",
    features: [
      "Lightweight EVE Prismatic technology",
      "100,000 km mileage support",
      "Custom fit for various EV frames",
      "Shock-resistant safety casing",
      "Extended driving range"
    ],
    specs: {
      capacities: "15Ah to 50Ah",
      voltage: "48V, 60V, 72V",
      cellType: "LFP Prismatic",
      warranty: "100,000 km Support"
    },
    price: "Contact for Quote",
    keywords: "Bicycle battery, Bike battery, Lithium battery",
    catalogUrl: "/products/catalogs/renewaa-ecoride-electric-bike-lithium-battery-specs.pdf"
  },
  {
    icon: Layers,
    slug: "voltstack-industrial-battery-backup-ups",
    title: "VoltStack: Industrial Battery Backup & UPS",
    description: "Scalable rack-mount and stackable battery systems. Modular Sri Lankan battery price for expanding energy needs.",
    overview: "VoltStack is the ultimate modular solution for growing enterprises. Start with a single 5kWh rack unit and expand as your energy needs increase. Its stackable architecture and simplified installation make it the most scalable industrial backup system on the market.",
    image: "/products/voltstack-industrial-battery-backup-ups.webp",
    features: [
      "Modular stackable configuration",
      "Standard 5kWh rack-mount units",
      "High scalability for commercial use",
      "LED status monitoring",
      "Simplified installation architecture"
    ],
    specs: {
      capacities: "100Ah (5kWh) Per Module",
      voltage: "48V",
      cellBrand: "EVE",
      installation: "Stackable / Rack mount"
    },
    price: "Contact for Quote",
    keywords: "Battery Backup, Scalable, Rack mount"
  }
]