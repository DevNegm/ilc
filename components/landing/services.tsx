import React from "react"
import type { Service } from "@/lib/types"
import { Briefcase, Globe, Award, Users, Calendar, GraduationCap, BookOpen, Lightbulb } from "lucide-react"

interface ServicesProps {
  services: Service[]
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  briefcase: Briefcase,
  globe: Globe,
  award: Award,
  users: Users,
  calendar: Calendar,
  "graduation-cap": GraduationCap,
  book: BookOpen,
  lightbulb: Lightbulb
}

export function Services({ services }: ServicesProps) {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            الخدمات
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mb-6" />
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            نقدم مجموعة متكاملة من الخدمات التدريبية والاستشارية
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Briefcase
            return (
              <div
                key={service._id}
                className="group relative p-8 bg-slate-50 rounded-2xl hover:bg-red-600 transition-all duration-300 hover:shadow-xl hover:shadow-red-600/20 hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-red-100 group-hover:bg-white/20 flex items-center justify-center transition-colors">
                    <IconComponent className="w-7 h-7 text-red-600 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-white mb-2 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 group-hover:text-white/80 transition-colors">
                      {service.description}
                    </p>
                  </div>
                </div>
                
                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-white/30 rounded-tr-lg" />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
