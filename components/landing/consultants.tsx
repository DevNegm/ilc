import type { Consultant } from "@/lib/types"
import { Linkedin, Twitter, Mail } from "lucide-react"

interface ConsultantsProps {
  consultants: Consultant[]
}

export function Consultants({ consultants }: ConsultantsProps) {
  return (
    <section id="consultants" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            استشاريون
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mb-6" />
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            فريق من الخبراء والمتخصصين ذوي الكفاءات العالية
          </p>
        </div>

        {/* Consultants Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {consultants.map((consultant) => (
            <div
              key={consultant._id}
              className="group relative"
            >
              {/* Card */}
              <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
                {/* Image */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={consultant.imageUrl || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80"}
                    alt={consultant.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  
                  {/* Social Links */}
                  <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                    <a
                      href="#"
                      className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-red-600 transition-colors"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-red-600 transition-colors"
                      aria-label="Twitter"
                    >
                      <Twitter className="w-5 h-5" />
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-red-600 transition-colors"
                      aria-label="Email"
                    >
                      <Mail className="w-5 h-5" />
                    </a>
                  </div>

                  {/* Info */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
                    <h3 className="text-xl font-bold text-white mb-1">
                      {consultant.name}
                    </h3>
                    <p className="text-red-400 text-sm font-medium">
                      {consultant.title}
                    </p>
                  </div>
                </div>
              </div>

              {/* Decorative element */}
              <div className="absolute -z-10 inset-0 bg-red-600 rounded-2xl translate-x-2 translate-y-2 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
