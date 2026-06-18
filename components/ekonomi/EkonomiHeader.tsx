"use client"

import { Bell, Shield } from "lucide-react"

export function EkonomiHeader() {
  return (
    <header className="flex items-center justify-between px-4 pt-5 pb-3">
      {/* Left: Avatar + Identity */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <div
            className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold"
            style={{
              background: "oklch(0.17 0.015 250)",
              border: "2px solid oklch(0.72 0.18 195 / 60%)",
              color: "oklch(0.72 0.18 195)",
              boxShadow: "0 0 10px oklch(0.72 0.18 195 / 20%)",
            }}
            aria-label="Profil fotoğrafı"
          >
            EÇ
          </div>
          <span
            className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2"
            style={{
              background: "oklch(0.72 0.2 145)",
              borderColor: "oklch(0.09 0.01 250)",
            }}
            aria-hidden="true"
          />
        </div>
        <div className="flex flex-col gap-0.5">
          <span
            className="text-sm font-bold tracking-wide"
            style={{ color: "oklch(0.92 0.005 250)" }}
          >
            Ercüment Çözer
          </span>
          <div
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm w-fit"
            style={{
              background: "oklch(0.78 0.16 80 / 12%)",
              border: "1px solid oklch(0.78 0.16 80 / 40%)",
            }}
          >
            <Shield
              className="w-2.5 h-2.5"
              style={{ color: "oklch(0.78 0.16 80)" }}
              aria-hidden="true"
            />
            <span
              className="text-[10px] font-semibold tracking-widest uppercase"
              style={{ color: "oklch(0.78 0.16 80)" }}
            >
              Devlet Başkanı
            </span>
          </div>
        </div>
      </div>

      {/* Right: Reserve Balance + Bell */}
      <div className="flex flex-col items-end gap-1.5">
        <button
          className="p-1 rounded-md relative self-end"
          style={{ color: "oklch(0.52 0.01 250)" }}
          aria-label="Bildirimler"
        >
          <Bell className="w-4 h-4" />
          <span
            className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full"
            style={{ background: "oklch(0.62 0.22 27)" }}
            aria-hidden="true"
          />
        </button>
        <div
          className="flex flex-col items-end gap-0.5 px-2.5 py-1.5 rounded-md"
          style={{
            background: "oklch(0.72 0.2 145 / 10%)",
            border: "1px solid oklch(0.72 0.2 145 / 25%)",
          }}
        >
          <span
            className="text-[8px] font-mono font-medium tracking-widest uppercase"
            style={{ color: "oklch(0.52 0.01 250)" }}
          >
            MERKEZ BANKASI REZERVİ
          </span>
          <span
            className="text-sm font-bold font-mono tracking-tight leading-none"
            style={{
              color: "oklch(0.72 0.2 145)",
              textShadow: "0 0 12px oklch(0.72 0.2 145 / 50%)",
            }}
          >
            $45.200.000
          </span>
        </div>
      </div>
    </header>
  )
}
