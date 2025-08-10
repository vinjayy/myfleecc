"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Tag, Timer, Truck } from "lucide-react"

export default function PricingCta({
  phone = "6281234567890",
  normalPrice = 499_000,
  salePrice = 259_000,
}: {
  phone?: string
  normalPrice?: number
  salePrice?: number
} = {}) {
  const waText =
    "Halo my fleecc, saya ingin pesan produk promo Rp 259.000. Mohon info stok warna: Hitam/Putih/Coklat/Navy/Abu-Abu/Cream."
  const waHref = `https://wa.me/${phone}?text=${encodeURIComponent(waText)}`
  const formatIDR = (n: number) => "Rp " + n.toLocaleString("id-ID")

  return (
    <div className="rounded-2xl border p-6 md:p-8 bg-white">
      <div className="flex items-center gap-2">
        <Badge className="bg-emerald-600 hover:bg-emerald-700">
          <Tag className="mr-1 h-4 w-4" />
          Promo
        </Badge>
        <span className="text-sm text-muted-foreground flex items-center gap-1">
          <Timer className="h-4 w-4" />
          Promo terbatas — selagi persediaan masih ada!
        </span>
      </div>

      <div className="mt-4 flex items-end gap-3">
        <div className="text-3xl md:text-4xl font-extrabold text-emerald-700">{formatIDR(salePrice)}</div>
        <div className="text-muted-foreground line-through">{formatIDR(normalPrice)}</div>
      </div>

      <ul className="mt-4 text-sm text-muted-foreground grid gap-2">
        <li className="flex items-center gap-2">
          <Truck className="h-4 w-4 text-emerald-600" /> Cepat dikirim
        </li>
        <li className="flex items-center gap-2">Garansi tukar ukuran</li>
      </ul>

      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <Button asChild size="lg" className="bg-emerald-600 hover:bg-emerald-700">
          <Link href={waHref} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="mr-2 h-5 w-5" />
            Pesan Sekarang via WhatsApp
          </Link>
        </Button>
        
      </div>
    </div>
  )
}
