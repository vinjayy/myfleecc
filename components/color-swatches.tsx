"use client"

import { cn } from "@/lib/utils"

type Swatch = { name: string; hex: string }

const defaultSwatches: Swatch[] = [
  { name: "Hitam", hex: "#111111" },
  { name: "Putih", hex: "#f8fafc" },
  { name: "Coklat", hex: "#8b5e3c" },
  { name: "Navy", hex: "#1f2a44" },
  { name: "Abu-Abu", hex: "#9ca3af" },
  { name: "Cream", hex: "#efe5d0" },
]

export default function ColorSwatches({ swatches = defaultSwatches }: { swatches?: Swatch[] } = {}) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
      {swatches.map((s) => (
        <div key={s.name} className="flex items-center gap-3 rounded-xl border p-3">
          <span
            aria-hidden
            className={cn(
              "h-8 w-8 rounded-full border",
              s.name === "Putih" ? "border-muted-foreground/30" : "border-transparent",
            )}
            style={{ backgroundColor: s.hex }}
            title={s.name}
          />
          <div className="text-sm font-medium">{s.name}</div>
        </div>
      ))}
    </div>
  )
}
