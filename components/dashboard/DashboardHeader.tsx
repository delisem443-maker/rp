"use client"

import { Bell, Shield } from "lucide-react"

export function DashboardHeader() {
  return (
    <header className="flex items-center justify-between px-4 pt-5 pb-4">
      {/* Left: Avatar + Identity */}
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div className="relative">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold"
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
          {/* Online indicator */}
          <span
            className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2"
            style={{
              background: "oklch(0.72 0.2 145)",
              borderColor: "oklch(0.09 0.01 250)",
            }}
            aria-label="Çevrimiçi"
          />
        </div>

        {/* Name + role */}
        <div className="flex flex-col gap-0.5">
          <span className="text-sm font-bold tracking-wide" style={{ color: "oklch(0.92 0.005 250)" }}>
            Ercüment Çözer
          </span>
          {/* Rank badge */}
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

      {/* Right: Country + Wallet + Bell */}
      <div className="flex flex-col items-end gap-1.5">
        {/* Country */}
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-medium" style={{ color: "oklch(0.52 0.01 250)" }}>
            Türkiye
          </span>
          <span className="text-base leading-none" role="img" aria-label="Türkiye bayrağı">🇹🇷</span>
          <button
            className="p-1 rounded-md relative"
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
        </div>
        {/* Wallet */}
        <div
          className="flex items-center gap-1 px-2.5 py-1 rounded-md"
          style={{
            background: "oklch(0.72 0.2 145 / 10%)",
            border: "1px solid oklch(0.72 0.2 145 / 25%)",
          }}
        >
          <span className="text-[10px] font-mono" style={{ color: "oklch(0.52 0.01 250)" }}>
            BAKİYE
          </span>
          <span
            className="text-sm font-bold font-mono tracking-tight"
            style={{ color: "oklch(0.72 0.2 145)" }}
          >
            $320.450
          </span>
        </div>
      </div>
    </header>
  )
}
