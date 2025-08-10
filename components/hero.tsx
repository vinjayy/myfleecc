"use client"

import Image from "next/image"
import { Badge } from "@/components/ui/badge"

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-emerald-50/60">
      <div className="container mx-auto px-4 pt-14 md:pt-20 pb-10 md:pb-16 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <Badge className="bg-emerald-600 hover:bg-emerald-700">my fleecc</Badge>
          <h1 className="mt-4 text-3xl md:text-5xl font-extrabold tracking-tight">
            Tampil Stylish Tanpa Mahal — Pilih Gaya Favoritmu Sekarang!✨
          </h1>
          <p className="mt-4 text-muted-foreground text-lg">
            Gaya baru, percaya diri baru. Produk eksklusif kami hadir untuk kamu yang ingin tampil beda, tanpa harus
            merogoh kocek dalam-dalam.
          </p>
        </div>
        <div aria-hidden={true} className="relative">
          
        </div>
      </div>
    </section>
  )
}
