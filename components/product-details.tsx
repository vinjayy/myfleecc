"use client"

import Image from "next/image"

export default function ProductDetails() {
  return (
    <div id="detail" className="space-y-6">
      <h2 className="text-2xl font-semibold">🧵 Detail Produk</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-muted-foreground">
        <div className="rounded-xl border p-4 flex flex-col items-center text-center">
          <Image
            src="/placeholder.svg?height=480&width=480"
            alt="Bahan: Premium Katun Linen"
            width={480}
            height={480}
            className="w-full h-auto object-cover rounded-lg mb-3"
          />
          <div className="text-sm">Bahan: Premium Katun Linen</div>
        </div>

        <div className="rounded-xl border p-4 flex flex-col items-center text-center">
          <Image
            src="/placeholder.svg?height=480&width=480"
            alt="Ukuran: All Size Fit to L"
            width={480}
            height={480}
            className="w-full h-auto object-cover rounded-lg mb-3"
          />
          <div className="text-sm">Ukuran: All Size Fit to L</div>
        </div>

        <div className="rounded-xl border p-4 flex flex-col items-center text-center">
          <Image
            src="/placeholder.svg?height=480&width=480"
            alt="Nyaman dipakai harian"
            width={480}
            height={480}
            className="w-full h-auto object-cover rounded-lg mb-3"
          />
          <div className="text-sm">Nyaman dipakai harian</div>
        </div>

        <div className="rounded-xl border p-4 flex flex-col items-center text-center">
          <Image
            src="/placeholder.svg?height=480&width=480"
            alt="Ringan dan menyerap keringat"
            width={480}
            height={480}
            className="w-full h-auto object-cover rounded-lg mb-3"
          />
          <div className="text-sm">Ringan dan menyerap keringat</div>
        </div>

        <div className="rounded-xl border p-4 flex flex-col items-center text-center">
          <Image
            src="/placeholder.svg?height=480&width=480"
            alt="Jahitan rapi dan kuat"
            width={480}
            height={480}
            className="w-full h-auto object-cover rounded-lg mb-3"
          />
          <div className="text-sm">Jahitan rapi dan kuat</div>
        </div>
      </div>
    </div>
  )
}
