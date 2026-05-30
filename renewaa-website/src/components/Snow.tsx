"use client"

import { useEffect, useState } from "react"

export default function Snow() {
  const [snowflakes, setSnowflakes] = useState<
    Array<{ id: number; left: number; delay: number; duration: number; size: number }>
  >([])

  useEffect(() => {
    const flakes = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 8 + Math.random() * 6,
      size: 4 + Math.random() * 6,
    }))
    const timer = setTimeout(() => setSnowflakes(flakes), 0)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-30">
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="snowflake absolute top-0 bg-white rounded-full"
          style={{
            left: `${flake.left}%`,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: 0.8,
            boxShadow: `0 0 ${flake.size}px rgba(255, 255, 255, 0.8)`,
            animation: `snowfall ${flake.duration}s linear ${flake.delay}s infinite`,
          }}
        />
      ))}
    </div>
//     <div className="fixed inset-0 pointer-events-none overflow-hidden z-30">
//       {snowflakes.map((flake) => (
//         <div
//           key={flake.id}
//           className="snowflake absolute top-0" 
//           style={{
//             left: `${flake.left}%`,
//             width: `${flake.size}px`,
//             height: `${flake.size}px`,
//             opacity: 0.8,
//             animation: `snowfall ${flake.duration}s linear ${flake.delay}s infinite`,
//           }}
//         />
//       ))}
//     </div>
  )
}
