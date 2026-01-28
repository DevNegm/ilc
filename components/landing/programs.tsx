"use client"

import type { Program } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { ArrowLeft, X, ChevronLeft, ChevronRight, MapPin, Clock, Images } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"

interface ProgramsProps {
  programs: Program[]
}

export function Programs({ programs }: ProgramsProps) {
  const categories = ["الكل", ...new Set(programs.map((p) => p.category))]
  const [activeCategory, setActiveCategory] = useState("الكل")
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const filteredPrograms =
    activeCategory === "الكل"
      ? programs
      : programs.filter((p) => p.category === activeCategory)

  const handleOpenModal = (program: Program) => {
    setSelectedProgram(program)
    setCurrentImageIndex(0)
  }

  const handleCloseModal = () => {
    setSelectedProgram(null)
    setCurrentImageIndex(0)
  }

  // Get images for a program - use images array if available, otherwise fallback to single imageUrl
  const getProgramImages = (program: Program): string[] => {
    if (program.images && program.images.length > 0) {
      return program.images
    }
    // Generate placeholder images for demo if no images exist
    const baseImage = program.imageUrl || "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80"
    return [
      baseImage,
      "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&q=80",
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80",
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
    ]
  }

  return (
    <section id="programs" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            البرامج التدريبية
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mb-6" />
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            اكتشف مجموعة متنوعة من البرامج التدريبية المصممة لتطوير مهاراتك المهنية
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? "bg-red-600 text-white shadow-lg shadow-red-600/30"
                  : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {filteredPrograms.map((program) => (
            <div
              key={program._id}
              onClick={() => handleOpenModal(program)}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={program.imageUrl || "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80"}
                  alt={program.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-red-600 text-white text-xs font-medium rounded-full">
                    {program.category}
                  </span>
                </div>

                {/* Featured Badge */}
                {program.featured && (
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-amber-500 text-white text-xs font-medium rounded-full">
                      مميز
                    </span>
                  </div>
                )}

                {/* Images indicator */}
                <div className="absolute bottom-4 right-4 flex items-center gap-1 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full">
                  <Images className="w-3.5 h-3.5 text-white" />
                  <span className="text-white text-xs font-medium">
                    {getProgramImages(program).length}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2">
                  {program.title}
                </h3>
                <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                  {program.description}
                </p>
                <Button
                  variant="ghost"
                  className="p-0 h-auto text-red-600 hover:text-red-700 hover:bg-transparent font-medium group/btn"
                >
                  عرض الصور
                  <ArrowLeft className="w-4 h-4 mr-1 transition-transform group-hover/btn:-translate-x-1" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button
            size="lg"
            className="bg-red-600 hover:bg-red-700 text-white px-8"
          >
            عرض جميع البرامج
          </Button>
        </div>
      </div>

      {/* Image Gallery Modal */}
      <Dialog open={!!selectedProgram} onOpenChange={(open) => !open && handleCloseModal()}>
        <DialogContent 
          className="max-w-4xl w-[95vw] p-0 gap-0 bg-slate-900 border-slate-800 overflow-hidden"
          showCloseButton={false}
        >
          {selectedProgram && (
            <>
              {/* Custom Close Button */}
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/70 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image Carousel */}
              <div className="relative">
                <Carousel className="w-full" opts={{ loop: true, direction: "rtl" }}>
                  <CarouselContent>
                    {getProgramImages(selectedProgram).map((image, index) => (
                      <CarouselItem key={index}>
                        <div className="relative aspect-[16/10] w-full">
                          <img
                            src={image || "/placeholder.svg"}
                            alt={`${selectedProgram.title} - صورة ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  
                  {/* Navigation Arrows */}
                  <CarouselPrevious 
                    className="left-4 bg-black/50 backdrop-blur-sm border-0 text-white hover:bg-black/70 hover:text-white"
                  />
                  <CarouselNext 
                    className="right-4 bg-black/50 backdrop-blur-sm border-0 text-white hover:bg-black/70 hover:text-white"
                  />
                </Carousel>

                {/* Image Counter */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full">
                  <span className="text-white text-sm font-medium">
                    {getProgramImages(selectedProgram).length} / {currentImageIndex + 1}
                  </span>
                </div>
              </div>

              {/* Program Info */}
              <div className="p-6 bg-slate-900 text-white" dir="rtl">
                <DialogHeader className="text-right mb-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="inline-block px-3 py-1 bg-red-600 text-white text-xs font-medium rounded-full mb-3">
                        {selectedProgram.category}
                      </span>
                      <DialogTitle className="text-2xl font-bold text-white text-right">
                        {selectedProgram.title}
                      </DialogTitle>
                    </div>
                    {selectedProgram.featured && (
                      <span className="px-3 py-1 bg-amber-500 text-white text-xs font-medium rounded-full shrink-0">
                        مميز
                      </span>
                    )}
                  </div>
                </DialogHeader>
                
                <DialogDescription className="text-slate-300 text-base leading-relaxed mb-6 text-right">
                  {selectedProgram.description}
                </DialogDescription>

                {/* Program Details */}
                <div className="flex flex-wrap gap-6 pt-4 border-t border-slate-700">
                  {selectedProgram.duration && (
                    <div className="flex items-center gap-2 text-slate-400">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">{selectedProgram.duration}</span>
                    </div>
                  )}
                  {selectedProgram.location && (
                    <div className="flex items-center gap-2 text-slate-400">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{selectedProgram.location}</span>
                    </div>
                  )}
                </div>

                {/* CTA Button */}
                <div className="mt-6">
                  <Button className="w-full bg-[#921211] hover:opacity-95 text-white">
                    سجل الآن
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
