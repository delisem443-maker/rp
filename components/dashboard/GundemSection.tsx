"use client"

import { ChevronRight, Radio } from "lucide-react"

const headlines = [
  {
    id: 1,
    headline: "Sınır Ötesi Operasyon İzni Meclis'ten Geçti!",
    cta: "DETAYLAR İÇİN TIKLAYIN",
    source: "Rumeli Ajansı",
    time: "5dk önce",
    urgency: "high" as const,
  },
  {
    id: 2,
    headline: "Merkez Bankası Faizleri Sabit Tutma Kararı Aldı.",
    cta: "Detaylar aşağıda",
    source: "Rumeli Ajansı",
    time: "12dk önce",
    urgency: "medium" as const,
  },
]

export function GundemSection() {
  return (
    <section className="px-4" aria-label="Gündem">
      {/* Section header */}
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-2">
          {/* Left accent bar */}
          <span
            className="w-0.5 h-4 rounded-full"
            style={{ background: "oklch(0.72 0.18 195)" }}
            aria-hidden="true"
          />
          <Radio
            className="w-3 h-3"
            style={{ color: "oklch(0.72 0.18 195)" }}
            aria-hidden="true"
          />
          <span
            className="text-[11px] font-semibold tracking-widest uppercase"
            style={{ color: "oklch(0.52 0.01 250)" }}
          >
            Gündem
          </span>
        </div>
        <button
          className="flex items-center gap-0.5 text-[10px] font-medium"
          style={{ color: "oklch(0.72 0.18 195)" }}
          aria-label="Tüm haberleri gör"
        >
          Tümü
          <ChevronRight className="w-3 h-3" aria-hidden="true" />
        </button>
      </div>

      {/* News rows */}
      <div className="flex flex-col gap-2">
        {headlines.map((item) => (
          <HeadlineRow key={item.id} {...item} />
        ))}
      </div>
    </section>
  )
}

function HeadlineRow({
  headline,
  cta,
  source,
  time,
  urgency,
}: {
  headline: string
  cta: string
  source: string
  time: string
  urgency: "high" | "medium"
}) {
  const accentColor =
    urgency === "high" ? "oklch(0.68 0.19 50)" : "oklch(0.72 0.18 195)"
  const accentBg =
    urgency === "high"
      ? "oklch(0.68 0.19 50 / 7%)"
      : "oklch(0.72 0.18 195 / 6%)"
  const borderColor =
    urgency === "high"
      ? "oklch(0.68 0.19 50 / 25%)"
      : "oklch(0.72 0.18 195 / 20%)"

  return (
    <button
      className="w-full text-left flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-150 active:scale-[0.98]"
      style={{
        background: accentBg,
        border: `1px solid ${borderColor}`,
      }}
      aria-label={`${headline} — ${source}`}
    >
      {/* Left urgency bar */}
      <span
        className="w-0.5 self-stretch rounded-full flex-shrink-0"
        style={{ background: accentColor }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p
          className="text-[12px] font-semibold leading-snug mb-1"
          style={{ color: "oklch(0.88 0.005 250)" }}
        >
          {headline}{" "}
          <span
            className="text-[10px] font-bold uppercase tracking-wide"
            style={{ color: accentColor }}
          >
            {cta}
          </span>
        </p>
        <p
          className="text-[10px] font-mono"
          style={{ color: "oklch(0.38 0.01 250)" }}
        >
          {source}{" "}
          <span style={{ color: "oklch(0.3 0.01 250)" }}>• {time}</span>
        </p>
      </div>

      {/* Chevron */}
      <ChevronRight
        className="w-4 h-4 flex-shrink-0"
        style={{ color: "oklch(0.35 0.01 250)" }}
        aria-hidden="true"
      />
    </button>
  )
}
