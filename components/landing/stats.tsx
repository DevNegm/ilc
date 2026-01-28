"use client"

import type { Stat } from "@/lib/types"
import { useEffect, useState, useRef } from "react"

interface StatsProps {
  stats: Stat[]
}

function AnimatedNumber({ value, duration = 2000 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    let startTime: number
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(progress * value))
      if (progress < 1) {
        requestAnimationFrame(step)
      }
    }
    requestAnimationFrame(step)
  }, [isVisible, value, duration])

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString("ar-EG")}
    </span>
  )
}

export function Stats({ stats }: StatsProps) {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-slate-900">
        <img
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-900" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            حقائق
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mb-6" />
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            أرقام تعكس مسيرتنا الناجحة في مجال التدريب والتطوير المهني
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {stats.map((stat) => (
            <div
              key={stat._id}
              className="group text-center p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-red-500/50 transition-all duration-300"
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-red-500 mb-3">
                <AnimatedNumber value={stat.number} />
              </div>
              <p className="text-white/80 text-lg font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Gallery below stats */}
      <div className="relative z-10 container mx-auto px-4 mt-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {[
            "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&q=80",
            "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&q=80",
            "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&q=80",
            "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&q=80"
          ].map((img, index) => (
            <div
              key={index}
              className="relative aspect-[4/3] rounded-xl overflow-hidden group"
            >
              <img
                src={img || "/placeholder.svg"}
                alt=""
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-red-600/0 group-hover:bg-red-600/30 transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
