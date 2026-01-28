import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Clock } from "lucide-react"

const upcomingPrograms = [
  {
    id: 1,
    title: "الدبلوم الاحترافي في القيادة الاستراتيجية",
    date: "15 فبراير 2026",
    location: "الرياض",
    duration: "6 أشهر"
  },
  {
    id: 2,
    title: "برنامج إدارة المشاريع الاحترافي PMP",
    date: "1 مارس 2026",
    location: "دبي",
    duration: "3 أشهر"
  }
]

export function UpcomingPrograms() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-slate-700">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            البرامج التدريبية القادمة
          </h2>
          <div className="w-24 h-1 bg-white mx-auto" />
        </div>

        {/* Programs List */}
        <div className="max-w-4xl mx-auto space-y-6">
          {upcomingPrograms.map((program) => (
            <div
              key={program.id}
              className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 hover:bg-white/20 transition-colors"
            >
              <div className="text-center md:text-right">
                <h3 className="text-xl font-bold text-white mb-3">
                  {program.title}
                </h3>
                <div className="flex flex-wrap justify-center md:justify-start gap-4 text-white/80 text-sm">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {program.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {program.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {program.duration}
                  </span>
                </div>
              </div>
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-red-600 whitespace-nowrap bg-transparent"
              >
                سجل الآن
              </Button>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <Button
            size="lg"
            className="bg-red-600 text-white hover:bg-red-600/60 px-8"
          >
            شاهد المزيد
          </Button>
        </div>
      </div>
    </section>
  )
}
