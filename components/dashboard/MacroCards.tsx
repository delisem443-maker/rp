"use client"

import { TrendingUp, TrendingDown, ArrowRight } from "lucide-react"

type CardData = {
  label: string
  value: string
  sub?: string
  valueColor: string
  trend?: "up" | "down" | "neutral"
  trendLabel?: string
  icon?: React.ReactNode
  accentColor: string
  bgAccent: string
}

const cards: CardData[] = [
  {
    label: "Enflasyon",
    value: "%25",
    sub: "Yıllık",
    valueColor: "oklch(0.62 0.22 27)",
    trend: "up",
    trendLabel: "+3.2pp",
    accentColor: "oklch(0.62 0.22 27)",
    bgAccent: "oklch(0.62 0.22 27 / 8%)",
  },
  {
    label: "Cari Açık",
    value: "Kritik",
    sub: "GDP'nin %6.8'i",
    valueColor: "oklch(0.62 0.22 27)",
    trend: "down",
    trendLabel: "↓ Kötüleşiyor",
    accentColor: "oklch(0.62 0.22 27)",
    bgAccent: "oklch(0.62 0.22 27 / 8%)",
  },
  {
    label: "Ülke Rejimi",
    value: "Demokrasi",
    sub: "Sivil Yönetim",
    valueColor: "oklch(0.65 0.2 290)",
    trend: "neutral",
    trendLabel: "Stabil",
    accentColor: "oklch(0.65 0.2 290)",
    bgAccent: "oklch(0.65 0.2 290 / 8%)",
  },
  {
    label: "GSYİH",
    value: "$1.2T",
    sub: "Son Çeyrek",
    valueColor: "oklch(0.72 0.2 145)",
    trend: "up",
    trendLabel: "+1.4%",
    accentColor: "oklch(0.72 0.2 145)",
    bgAccent: "oklch(0.72 0.2 145 / 8%)",
  },
  {
    label: "İşsizlik",
    value: "%11.4",
    sub: "Genel",
    valueColor: "oklch(0.68 0.19 50)",
    trend: "up",
    trendLabel: "+0.3pp",
    accentColor: "oklch(0.68 0.19 50)",
    bgAccent: "oklch(0.68 0.19 50 / 8%)",
  },
  {
    label: "Döviz Rezervi",
    value: "$48.2M",
    sub: "Merkez Bankası",
    valueColor: "oklch(0.72 0.18 195)",
    trend: "down",
    trendLabel: "-$2.1M",
    accentColor: "oklch(0.72 0.18 195)",
    bgAccent: "oklch(0.72 0.18 195 / 8%)",
  },
]

export function MacroCards() {
  return (
    <section className="px-4" aria-label="Makro Ekonomi Göstergeleri">
      <div className="flex items-center justify-between mb-3">
        <span
          className="text-[11px] font-semibold tracking-widest uppercase"
          style={{ color: "oklch(0.52 0.01 250)" }}
        >
          Makro Ekonomi
        </span>
        <button
          className="flex items-center gap-1 text-[10px] font-medium"
          style={{ color: "oklch(0.72 0.18 195)" }}
          aria-label="Tüm ekonomi göstergelerini gör"
        >
          Tümü <ArrowRight className="w-2.5 h-2.5" aria-hidden="true" />
        </button>
      </div>

      {/* Horizontal scrollable cards */}
      <div
        className="flex gap-3 overflow-x-auto pb-2"
        style={{ scrollbarWidth: "none" }}
        role="list"
        aria-label="Ekonomi kartları"
      >
        {cards.map((card) => (
          <MacroCard key={card.label} {...card} />
        ))}
      </div>
    </section>
  )
}

function MacroCard({
  label,
  value,
  sub,
  valueColor,
  trend,
  trendLabel,
  accentColor,
  bgAccent,
}: CardData) {
  return (
    <div
      className="flex-shrink-0 w-32 rounded-xl p-3 flex flex-col gap-2"
      style={{
        background: bgAccent,
        border: `1px solid ${accentColor}25`,
      }}
      role="listitem"
    >
      {/* Top: label + trend */}
      <div className="flex items-start justify-between">
        <span
          className="text-[10px] font-semibold uppercase tracking-wider leading-tight"
          style={{ color: "oklch(0.52 0.01 250)" }}
        >
          {label}
        </span>
        {trend === "up" && (
          <TrendingUp
            className="w-3 h-3 flex-shrink-0"
            style={{ color: "oklch(0.62 0.22 27)" }}
            aria-hidden="true"
          />
        )}
        {trend === "down" && (
          <TrendingDown
            className="w-3 h-3 flex-shrink-0"
            style={{ color: "oklch(0.62 0.22 27)" }}
            aria-hidden="true"
          />
        )}
      </div>

      {/* Value */}
      <span
        className="text-base font-bold font-mono leading-none"
        style={{ color: valueColor }}
      >
        {value}
      </span>

      {/* Sub + trend label */}
      <div className="flex flex-col gap-0.5">
        {sub && (
          <span
            className="text-[9px] leading-none"
            style={{ color: "oklch(0.4 0.01 250)" }}
          >
            {sub}
          </span>
        )}
        {trendLabel && (
          <span
            className="text-[10px] font-mono font-semibold"
            style={{ color: accentColor }}
          >
            {trendLabel}
          </span>
        )}
      </div>
    </div>
  )
}
