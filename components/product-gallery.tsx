"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const defaultImages = [
  { src: "/placeholder.svg?height=640&width=640", alt: "Tampilan depan" },
  { src: "/placeholder.svg?height=640&width=640", alt: "Tampilan belakang" },
  { src: "/placeholder.svg?height=640&width=640", alt: "Tampilan samping" },
  { src: "/placeholder.svg?height=640&width=640", alt: "Bagian dalam" },
  { src: "/placeholder.svg?height=640&width=640", alt: "Dipakai model" },
  { src: "/placeholder.svg?height=640&width=640", alt: "Detail material" },
]

export default function ProductGallery({
  images = defaultImages,
}: {
  images?: { src: string; alt: string }[]
} = {}) {
  const scrollerRef = useRef<HTMLDivElement | null>(null)
  const [index, setIndex] = useState(0)

  const next = () => {
    const el = scrollerRef.current
    if (!el) return
    const newIndex = (index + 1) % images.length
    el.scrollTo({ left: el.clientWidth * newIndex, behavior: "smooth" })
    setIndex(newIndex)
  }
  const prev = () => {
    const el = scrollerRef.current
    if (!el) return
    const newIndex = (index - 1 + images.length) % images.length
    el.scrollTo({ left: el.clientWidth * newIndex, behavior: "smooth" })
    setIndex(newIndex)
  }

  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return
    const handler = () => {
      const i = Math.round(el.scrollLeft / el.clientWidth)
      setIndex(i)
    }
    el.addEventListener("scroll", handler, { passive: true })
    return () => el.removeEventListener("scroll", handler)
  }, [])

  return (
    <div id="galeri" className="space-y-6">
      {/* Mobile slider */}
      <div className="relative md:hidden">
        <div
          ref={scrollerRef}
          className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {images.map((img, i) => (
            <div key={i} className="min-w-full snap-center">
              <Image
                src={img.src || "/placeholder.svg"}
                alt={img.alt}
                width={800}
                height={800}
                className="w-full h-[340px] object-cover rounded-xl border"
                priority={i === 0}
              />
            </div>
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-2">
          {images.map((_, i) => (
            <span
              key={i}
              className={
                i === index ? "h-2 w-2 rounded-full bg-emerald-600" : "h-2 w-2 rounded-full bg-white/70 border"
              }
            />
          ))}
        </div>
        <div className="absolute inset-y-0 left-0 flex items-center">
          <Button variant="secondary" size="icon" className="rounded-full ml-2" onClick={prev} aria-label="Sebelumnya">
            <ChevronLeft className="h-5 w-5" />
          </Button>
        </div>
        <div className="absolute inset-y-0 right-0 flex items-center">
          <Button variant="secondary" size="icon" className="rounded-full mr-2" onClick={next} aria-label="Berikutnya">
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Desktop grid */}
      <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-4">
        {images.map((img, i) => (
          <Image
            key={i}
            src={img.src || "/placeholder.svg"}
            alt={img.alt}
            width={600}
            height={600}
            className="aspect-square w-full object-cover rounded-xl border"
          />
        ))}
      </div>
    </div>
  )
}
