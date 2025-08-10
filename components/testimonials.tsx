"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

type Testimonial = {
  name: string
  city: string
  rating: number
  text: string
  photo: string
}

const defaultTestimonials: Testimonial[] = [
  {
    name: "Aulia",
    city: "Jakarta",
    rating: 5,
    text: "Bahannya adem banget, warnanya juga elegan. Worth it dengan harga segini.",
    photo: "/placeholder.svg?height=320&width=480",
  },
  {
    name: "Rani",
    city: "Bandung",
    rating: 5,
    text: "Sudah beli 2 warna. Fix bakal beli lagi!",
    photo: "/placeholder.svg?height=320&width=480",
  },
  {
    name: "Dian",
    city: "Surabaya",
    rating: 5,
    text: "Cutting-nya pas, dipakai seharian tetap nyaman.",
    photo: "/placeholder.svg?height=320&width=480",
  },
  {
    name: "Adi",
    city: "Depok",
    rating: 5,
    text: "Jahitan rapi, premium banget rasanya.",
    photo: "/placeholder.svg?height=320&width=480",
  },
  {
    name: "Maya",
    city: "Bekasi",
    rating: 5,
    text: "Varian warnanya cakep-cakep. Navy favoritku!",
    photo: "/placeholder.svg?height=320&width=480",
  },
  {
    name: "Nadia",
    city: "Malang",
    rating: 5,
    text: "Harga promo bikin happy, kualitas tetap juara.",
    photo: "/placeholder.svg?height=320&width=480",
  },
  {
    name: "Raka",
    city: "Tangerang",
    rating: 5,
    text: "Respon cepat, packing rapi, recommended!",
    photo: "/placeholder.svg?height=320&width=480",
  },
  {
    name: "Sinta",
    city: "Bogor",
    rating: 5,
    text: "All size fit to L beneran fit. Nyaman banget.",
    photo: "/placeholder.svg?height=320&width=480",
  },
  {
    name: "Putri",
    city: "Semarang",
    rating: 5,
    text: "Repeat order karena suka sama bahannya.",
    photo: "/placeholder.svg?height=320&width=480",
  },
  {
    name: "Yuda",
    city: "Yogyakarta",
    rating: 5,
    text: "Cream dan Coklat tampil elegan, cocok buat kerja.",
    photo: "/placeholder.svg?height=320&width=480",
  },
]

export default function Testimonials({
  testimonials = defaultTestimonials,
  autoPlay = true,
  interval = 3500,
}: {
  testimonials?: Testimonial[]
  autoPlay?: boolean
  interval?: number
} = {}) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [page, setPage] = useState(0)
  const [pageCount, setPageCount] = useState(1)

  // Visible cards per view
  const cardsPerView = 1 // mobile baseline; we’ll measure for desktop on scroll

  const scrollToPage = (p: number) => {
    const el = containerRef.current
    if (!el) return
    const width = el.clientWidth
    el.scrollTo({ left: width * p, behavior: "smooth" })
    setPage(p)
  }

  const next = () => {
    const el = containerRef.current
    if (!el) return
    const totalPages = Math.ceil(testimonials.length / getCountPerView(el))
    const newPage = (page + 1) % totalPages
    scrollToPage(newPage)
  }

  const prev = () => {
    const el = containerRef.current
    if (!el) return
    const totalPages = Math.ceil(testimonials.length / getCountPerView(el))
    const newPage = (page - 1 + totalPages) % totalPages
    scrollToPage(newPage)
  }

  // Determine cards per view based on container width
  const getCountPerView = (el: HTMLDivElement) => {
    const w = el.clientWidth
    if (w >= 1024) return 3
    if (w >= 640) return 2
    return 1
  }

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    let timer: any
    if (autoPlay) {
      timer = setInterval(() => {
        next()
      }, interval)
    }
    const onHover = () => timer && clearInterval(timer)
    const onLeave = () => {
      if (autoPlay) {
        timer = setInterval(() => next(), interval)
      }
    }
    el.addEventListener("mouseenter", onHover)
    el.addEventListener("mouseleave", onLeave)
    return () => {
      if (timer) clearInterval(timer)
      el.removeEventListener("mouseenter", onHover)
      el.removeEventListener("mouseleave", onLeave)
    }
  }, [page, autoPlay, interval])

  // Sync page on manual scroll
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const handler = () => {
      const p = Math.round(el.scrollLeft / el.clientWidth)
      setPage(p)
    }
    el.addEventListener("scroll", handler, { passive: true })
    return () => el.removeEventListener("scroll", handler)
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const recompute = () => {
      const total = Math.ceil(testimonials.length / getCountPerView(el))
      setPageCount(total)
    }
    recompute()
    const ro = new ResizeObserver(recompute)
    ro.observe(el)
    window.addEventListener("orientationchange", recompute)
    window.addEventListener("resize", recompute)
    return () => {
      ro.disconnect()
      window.removeEventListener("orientationchange", recompute)
      window.removeEventListener("resize", recompute)
    }
  }, [testimonials.length])

  return (
    <div className="relative">
      <div ref={containerRef} className="overflow-x-auto no-scrollbar scroll-smooth">
        <div className="grid grid-flow-col auto-cols-[100%] sm:auto-cols-[50%] lg:auto-cols-[33.333%] gap-4">
          {testimonials.map((t, i) => (
            <Card key={i} className="h-full">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Image
                    src={t.photo || "/placeholder.svg"}
                    alt={`Foto ${t.name}`}
                    width={64}
                    height={64}
                    className="h-12 w-12 rounded-full object-cover border"
                  />
                  <div>
                    <div className="font-semibold">{t.name}</div>
                    <div className="text-sm text-muted-foreground">{t.city}</div>
                    <div className="flex mt-1">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star
                          key={s}
                          className={`h-4 w-4 ${s < t.rating ? "fill-emerald-500 text-emerald-500" : "text-muted-foreground"}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">“{t.text}”</CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2">
        {Array.from({ length: pageCount }).map((_, i) => (
          <span
            key={i}
            className={i === page ? "h-2 w-2 rounded-full bg-emerald-600" : "h-2 w-2 rounded-full bg-muted"}
          />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center justify-between">
        <Button
          variant="secondary"
          size="icon"
          onClick={prev}
          aria-label="Sebelumnya"
          className="pointer-events-auto rounded-full ml-2"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <Button
          variant="secondary"
          size="icon"
          onClick={next}
          aria-label="Berikutnya"
          className="pointer-events-auto rounded-full mr-2"
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>
    </div>
  )
}
