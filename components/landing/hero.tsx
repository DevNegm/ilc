"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, GraduationCap, Users, FileCheck } from "lucide-react"
import { useState, useEffect } from "react"

interface HeroProps {
  title: string
  subtitle: string
  cta: string
  imageUrl?: string
}

const heroImages = [
  "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1920&q=80",
  "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&q=80",
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920&q=80"
]

const features = [
  { icon: GraduationCap, label: "تدريب", description: "برامج تدريبية متخصصة" },
  { icon: FileCheck, label: "شهادات", description: "شهادات معتمدة دولياً" },
  { icon: Users, label: "توثيق", description: "توثيق وتأهيل مهني" }
]

export function Hero({ title, subtitle, cta, imageUrl }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const images = imageUrl ? [imageUrl, ...heroImages.slice(1)] : heroImages

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [images.length])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % images.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + images.length) % images.length)

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Slides */}
      {images.map((img, index) => (
        <div
          key={img}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={img || "/placeholder.svg"}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-slate-900/95 via-slate-900/80 to-slate-900/60" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-24">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight text-balance">
            {title}
          </h1>
          <p className="text-lg sm:text-xl text-white/80 mb-10 max-w-2xl mx-auto text-pretty">
            {subtitle}
          </p>
          <Button 
            size="lg" 
            className="bg-red-600 hover:bg-red-700 text-white px-10 py-6 text-lg rounded-lg shadow-lg shadow-red-600/30 transition-all hover:shadow-red-600/50 hover:scale-105"
          >
            {cta}
          </Button>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={feature.label}
              className={`group relative p-6 rounded-xl backdrop-blur-md transition-all duration-300 hover:scale-105 cursor-pointer ${
                index === 2
                  ? "bg-red-600 text-white"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <div className="flex flex-col items-center text-center gap-3">
                <feature.icon className="w-10 h-10" />
                <h3 className="font-bold text-lg">{feature.label}</h3>
                <p className="text-sm opacity-80">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? "bg-red-600 w-8" : "bg-white/50 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
