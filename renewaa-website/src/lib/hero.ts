import { services } from "./services";

export const slides = [
    // {
    //   title: "Lithium Battery Packs",
    //   button: "Learn More",
    //   src: "/hero/Lithium-Battery-Packs.webp",
    //    product: products.find(s => s.title === "Lithium Battery Packs"),
    // },
    {
      title: "Forklift Repair & Battery Packs",
      button: "Learn More",
      src: "/hero/Forklifts-Battery-Packs.webp",
      product: services.find(s => s.title === "Forklift Repair & Battery Packs"),
    },
    {
      title: "E-Bike Battery Repair & Upgrades",
      button: "Learn More",
      src: "/hero/E-Bike-Battery-Packs.webp",
      product: services.find(s => s.title === "E-Bike Battery Repair & Upgrades"),
    },
    {
      title: "EV Battery Repair & Upgrades",
      button: "Learn More",
      src: "/hero/EV-Battery-Upgrades.webp",
      product: services.find(s => s.title === "EV Battery Repair & Upgrades"),
    },
    {
      title: "Solar Power Systems",
      button: "Learn More",
      src: "/hero/Solar-Power-Systems.webp",
      product: services.find(s => s.title === "Solar Power Systems"),
    }
    ,
    {
      title: "Custom Engineering & R&D",
      button: "Learn More",
      src: "/hero/Custom-Engineering.webp",
      product: services.find(s => s.title === "Custom Engineering & R&D"),
    }
  ]