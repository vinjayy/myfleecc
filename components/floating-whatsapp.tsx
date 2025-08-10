"use client"

import Link from "next/link"
import { MessageCircle } from "lucide-react"

export default function FloatingWhatsapp({
  phone = "6281234567890",
  text = "Halo my fleecc, saya ingin order sekarang.",
}: {
  phone?: string
  text?: string
} = {}) {
  const href = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
  return (
    <div className="fixed bottom-6 right-6 z-40">
      <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center h-14 w-14 rounded-full shadow-lg bg-emerald-600 hover:bg-emerald-700 text-white"
        aria-label="Chat WhatsApp my fleecc"
      >
        <MessageCircle className="h-6 w-6" />
      </Link>
      <span className="sr-only">Buka WhatsApp untuk pesan</span>
    </div>
  )
}
