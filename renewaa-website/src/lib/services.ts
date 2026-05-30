import { Sun, Building, Car, Bike, Forklift, LucideIcon } from "lucide-react"

export interface Service {
  slug: string;
  icon: LucideIcon;
  title: string;
  description: string;
  overview: string;
  image: string;
  features: string[]; 
  price: string;
  [key: string]: string | string[] | LucideIcon | undefined;
}

export type SerializableService = Omit<Service, 'icon'>;

export const services = [
  {
    icon: Sun,
    slug: "solar-power-systems",
    title: "Solar Power Systems",
    description: "Expert installation of Hybrid, Off-grid, and On-grid Solar Systems paired with high-performance Solar Battery storage.",
    overview: "Transition to clean energy with our comprehensive Solar Power Systems. Whether you need an On-grid solar system to slash bills, an Off-grid solar system for remote independence, or a Hybrid solar system for 24/7 backup, we provide high-efficiency panels and integrated solar battery storage for islandwide reliability.",
    image: "/services/solar-power-systems.webp",
    features: [
      "On-grid solar systems for net-metering savings",
      "Off-grid solar systems with long-range lithium storage",
      "Hybrid solar systems for seamless backup power",
      "Tier-1 high-efficiency solar panels",
      "Smart inverter technology with mobile monitoring"
    ],
    ongrid_systems: "Direct utility grid connection for maximum ROI and net-accounting.",
    off_grid_systems: "Complete energy independence with deep-cycle lithium storage.",
    hybrid_systems: "The best of both worlds: grid savings with battery security.",
    applications: "Residential, Commercial, and Industrial Solar Installations.",
    price: "Starting from LKR 800,000"
  },
  {
    icon: Car,
    slug: "ev-battery-repair-upgrades",
    title: "EV Battery Repair & Upgrades",
    description: "Specialized EV battery replacement and range upgrades for Nissan Leaf, Mitsubishi Outlander PHEV, and Mahindra E2O.",
    overview: "Don't let range anxiety hold you back. Our EV Battery Upgrade services give your electric vehicle a second life. We specialize in high-capacity battery replacement for the Nissan Leaf (400km+ range), Outlander battery replacement, and Mahindra E2O battery balancers, ensuring your EV performs better than new.",
    image: "/services/ev-battery-repair-upgrades.webp",
    features: [
      "Nissan Leaf battery replacement (High-capacity 40kWh - 62kWh)",
      "Mitsubishi Outlander battery replacement & range extension",
      "Long-range lithium cell upgrades for Mahindra E2O",
      "Advanced EV battery diagnostics and cell balancing",
      "Professional EV repair with certified safety standards"
    ],
    technology: "Automotive-grade high-energy density lithium packs",
    compatibility: "Nissan Leaf, Mitsubishi Outlander, Mahindra E2O, and more",
    applications: "Range extension, SOH (State of Health) restoration, and performance tuning.",
    price: "Contact us for more details"
  },
  {
    icon: Bike,
    slug: "e-bike-battery-repair-upgrades",
    title: "E-Bike Battery Repair & Upgrades",
    description: "High-performance E-bike battery replacement and repair. Custom long-range electric bike battery packs with high-capacity cells.",
    overview: "Power your ride with our ECO RIDE series. We offer expert E-bike repair and custom electric bike battery builds. Whether you need a battery replacement for a daily commuter or a high-capacity long-range pack for a delivery fleet, our lithium battery solutions provide unmatched durability and performance.",
    image: "/services/e-bike-battery-repair-upgrades.webp",
    features: [
      "Custom long-range electric bike battery packs",
      "Professional e-bike battery repair and restoration",
      "High-capacity 18650 and 21700 cell configurations",
      "100,000 km warranty on premium builds",
      "Weather-resistant and vibration-proof casing"
    ],
    technology: "Premium Lithium-ion cell technology",
    range: "Industry-leading range per charge (customizable)",
    warranty: "Extended mileage/time-based warranty",
    monitoring: "Optional Bluetooth smart-monitoring app",
    price: "Contact us for more details"
  },
  {
    icon: Forklift,
    slug: "forklift-battery-repair-upgrades",
    title: "Forklift Repair & Battery Packs",
    description: "High-capacity Lithium Forklift Battery replacement for industrial fleets. Low maintenance and fast charging for 24/7 operations.",
    overview: "Upgrade your warehouse efficiency with LOAD MAX Lithium Forklift Battery systems. Replacing traditional lead-acid units with high-capacity lithium reduces downtime through fast charging and eliminates the need for battery watering or maintenance, significantly lowering your industrial operating costs.",
    image: "/services/forklift-battery-repair-upgrades.webp",
    features: [
      "Direct lithium forklift battery replacement (Plug-and-play)",
      "Fast charging support for multi-shift operations",
      "High-capacity power delivery for heavy lifting",
      "Maintenance-free operation (No watering required)",
      "Industrial-grade reliability with 5+ year lifespan"
    ],
    technology: "Advanced LiFePO4 (Lithium Iron Phosphate)",
    current: "High-discharge capability for peak performance",
    lifespan: "Up to 3x longer than traditional lead-acid batteries",
    charging: "Opportunity charging compatible",
    price: "Starting from LKR 695,000"
  },
  {
    icon: Building,
    slug: "custom-engineering",
    title: "Custom Engineering & R&D",
    description: "Tailor-made custom battery packs, industrial battery backup, and innovative EV charging infrastructure development.",
    overview: "Renewaa is at the forefront of energy innovation. We offer custom engineering for unique industrial battery backup needs, bespoke custom battery pack design for specialized machinery, and R&D for next-gen technologies like wireless BMS and fast EV charging (CCS2/CHAdeMO).",
    image: "/services/custom-engineering.webp",
    features: [
      "Bespoke custom battery pack design for any application",
      "Robust industrial battery backup for critical infrastructure",
      "Wi-BMS: Wireless Battery Management Systems",
      "EV fast-charging station development (CCS2/CHAdeMO)",
      "Autonomous driving and smart grid AI software"
    ],
    bespoke_battery_design: "Engineering packs for unique voltage, space, and weight constraints.",
    wireless_bms: "Patented wireless technology for safer, lighter battery systems.",
    ev_charging_solutions: "Public and private infrastructure for rapid EV charging.",
    smart_tech_platforms: "Cloud-based energy management and AI-driven monitoring.",
    price: "Contact us for more details"
  },
]