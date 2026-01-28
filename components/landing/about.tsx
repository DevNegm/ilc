import type { AboutSection as AboutSectionType } from "@/lib/types"
import { Eye, Target, Heart } from "lucide-react"

interface AboutProps {
  data: AboutSectionType
}

const iconMap = {
  vision: Eye,
  mission: Target,
  values: Heart
}

export function About({ data }: AboutProps) {
  const cards = [
    {
      key: "vision",
      title: data.vision,
      description: data.visionDescription,
      imageUrl: data.visionImageUrl,
      icon: iconMap.vision
    },
    {
      key: "mission",
      title: data.mission,
      description: data.missionDescription,
      imageUrl: data.missionImageUrl,
      icon: iconMap.mission
    },
    {
      key: "values",
      title: data.values,
      description: data.valuesDescription,
      imageUrl: data.valuesImageUrl,
      icon: iconMap.values
    }
  ]

  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            {data.title}
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mb-6" />
          <p className="text-lg text-slate-600 max-w-2xl mx-auto text-pretty">
            {data.description}
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {cards.map((card, index) => (
            <div
              key={card.key}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={card.imageUrl || "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80"}
                  alt={card.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center">
                      <card.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{card.title}</h3>
                  </div>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <p className="text-slate-600 leading-relaxed">
                  {card.description}
                </p>
              </div>

              {/* Decorative accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-red-600/10 rounded-bl-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
