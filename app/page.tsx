import { MessageCircle } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"

import Hero from "@/components/hero"
import ColorSwatches from "@/components/color-swatches"
import ProductDetails from "@/components/product-details"
import DetailPhotos from "@/components/detail-photos"
import PricingCta from "@/components/pricing-cta"
import Testimonials from "@/components/testimonials"
import FloatingWhatsapp from "@/components/floating-whatsapp"

export const metadata = {
  title: "my fleecc — Tampil Stylish Tanpa Mahal",
  description:
    "Tampil Stylish Tanpa Mahal — Pilih Gaya Favoritmu Sekarang! Fashion & Bags my fleecc, 6 warna, bahan premium, nyaman dipakai harian.",
}

export default function Page() {
  return (
    <main className="min-h-dvh">
      {/* HERO */}
      <Hero />

      {/* COLORS */}
      <section className="container mx-auto px-4 py-10">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-semibold">🎨 Tersedia 6 Warna</h2>
          <p className="text-muted-foreground mt-2">
            Tersedia dalam 6 warna menarik: Hitam | Putih | Coklat | Navy | Abu-Abu | Cream
          </p>
        </div>
        <div className="mt-6">
          <ColorSwatches />
        </div>
      </section>

      {/* PRODUCT GALLERY 6 FOTO (Listed Down) */}
      <section className="container mx-auto px-4 py-10" id="galeri">
        <div className="max-w-2xl mx-auto flex flex-col gap-4">
          
          

          <Image
            src="/placeholder.svg?height=640&width=640"
            alt="Foto produk 1 — tampilan depan"
            width={800}
            height={800}
            className="w-full h-auto rounded-xl border object-cover"
            priority
          />
          <Image
            src="/placeholder.svg?height=640&width=640"
            alt="Foto produk 2 — tampilan belakang"
            width={800}
            height={800}
            className="w-full h-auto rounded-xl border object-cover"
          />
          <Image
            src="/placeholder.svg?height=640&width=640"
            alt="Foto produk 3 — tampilan samping"
            width={800}
            height={800}
            className="w-full h-auto rounded-xl border object-cover"
          />
          <Image
            src="/placeholder.svg?height=640&width=640"
            alt="Foto produk 4 — bagian dalam"
            width={800}
            height={800}
            className="w-full h-auto rounded-xl border object-cover"
          />
          <Image
            src="/placeholder.svg?height=640&width=640"
            alt="Foto produk 5 — dipakai model"
            width={800}
            height={800}
            className="w-full h-auto rounded-xl border object-cover"
          />
          <Image
            src="/placeholder.svg?height=640&width=640"
            alt="Foto produk 6 — detail material"
            width={800}
            height={800}
            className="w-full h-auto rounded-xl border object-cover"
          />
        </div>
      </section>

      {/* PRODUCT DETAILS */}
      <section className="container mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <ProductDetails />
          <PricingCta />
        </div>
      </section>

      {/* DETAIL PHOTOS */}
      <DetailPhotos />

      {/* PENEGAS */}
      <section className="container mx-auto px-4 py-10">
        <Card className="border-emerald-200/60">
          <CardHeader>
            <CardTitle className="text-xl">💬 Kata-kata Penegas</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            Buktikan sendiri kualitas dan kenyamanannya. Banyak yang sudah repeat order!
          </CardContent>
        </Card>
      </section>

      {/* TESTIMONIALS */}
      <section className="container mx-auto px-4 py-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold">⭐ Ulasan Bintang (Testimoni)</h2>
            <p className="text-muted-foreground mt-2">
              Testimoni berjalan otomatis. Kamu bisa memasukkan 10 ulasan beserta fotonya.
            </p>
          </div>
        </div>
        <div className="mt-6">
          <Testimonials />
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="container mx-auto px-4 pt-6 pb-20">
        <div className="bg-muted/40 rounded-xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-semibold">Siap tampil stylish tanpa mahal?</h3>
            <p className="text-muted-foreground mt-1">Klik tombol di bawah untuk langsung pesan via WhatsApp.</p>
          </div>
          <div className="w-full md:w-auto">
            <Button
              asChild
              className="bg-emerald-600 hover:bg-emerald-700 h-14 md:h-16 text-base md:text-lg w-full md:w-auto px-8"
            >
              <Link
                href="https://wa.me/6281413215200?text=Halo%20my%20fleecc%2C%20saya%20ingin%20pesan%20produk%20%28Sebutkan%20warna%20pilihan%29."
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-6 w-6" />
                Pesan Sekarang via WhatsApp
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FLOATING WA */}
      <FloatingWhatsapp />
    </main>
  )
}
