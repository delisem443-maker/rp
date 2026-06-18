"use client"

import { useState } from "react"
import { AlertTriangle, HelpCircle, TrendingUp, Eye, Users } from "lucide-react"

export function InfamySection() {
  const [tooltip, setTooltip] = useState(false)

  return (
    <section
      className="mx-4 rounded-xl p-4"
      style={{
        background: "oklch(0.13 0.015 250)",
        border: "1px solid oklch(1 0 0 / 8%)",
      }}
      aria-label="Kötü Şöhret ve Durum"
    >
      {/* Section header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-1.5">
          <AlertTriangle
            className="w-3.5 h-3.5"
            style={{ color: "oklch(0.68 0.19 50)" }}
            aria-hidden="true"
          />
          <span
            className="text-[11px] font-semibold tracking-widest uppercase"
            style={{ color: "oklch(0.52 0.01 250)" }}
          >
            Ulusal Durum
          </span>
        </div>
        <span
          className="text-[10px] font-mono px-1.5 py-0.5 rounded"
          style={{
            background: "oklch(0.62 0.22 27 / 12%)",
            color: "oklch(0.68 0.19 50)",
            border: "1px solid oklch(0.62 0.22 27 / 30%)",
          }}
        >
          YÜKSEK RİSK
        </span>
      </div>

      {/* Infamy Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-1.5">
            <span
              className="text-xs font-semibold"
              style={{ color: "oklch(0.85 0.01 250)" }}
            >
              Kötü Şöhret
            </span>
            {/* Tooltip */}
            <div className="relative">
              <button
                onMouseEnter={() => setTooltip(true)}
                onMouseLeave={() => setTooltip(false)}
                onFocus={() => setTooltip(true)}
                onBlur={() => setTooltip(false)}
                aria-label="Kötü şöhret hakkında bilgi"
              >
                <HelpCircle
                  className="w-3 h-3"
                  style={{ color: "oklch(0.4 0.01 250)" }}
                />
              </button>
              {tooltip && (
                <div
                  className="absolute left-0 bottom-5 w-48 p-2 rounded-lg z-50 text-[10px] leading-relaxed"
                  style={{
                    background: "oklch(0.17 0.015 250)",
                    border: "1px solid oklch(1 0 0 / 15%)",
                    color: "oklch(0.6 0.01 250)",
                    boxShadow: "0 8px 24px oklch(0 0 0 / 60%)",
                  }}
                  role="tooltip"
                >
                  Kötü şöhret, yaptığınız tartışmalı kararların birikimli etkisini gösterir. Yüksek kötü şöhret diplomatik yaptırımlara yol açar.
                </div>
              )}
            </div>
          </div>
          <span
            className="text-xs font-bold font-mono"
            style={{ color: "oklch(0.62 0.22 27)" }}
          >
            35 / 100
          </span>
        </div>

        {/* Progress bar track */}
        <div
          className="relative h-2.5 rounded-full overflow-hidden"
          style={{
            background: "oklch(0.17 0.015 250)",
            border: "1px solid oklch(1 0 0 / 6%)",
          }}
          role="progressbar"
          aria-valuenow={35}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Kötü şöhret: 35%"
        >
          {/* Fill */}
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: "35%",
              background: "linear-gradient(90deg, oklch(0.62 0.22 27), oklch(0.68 0.19 50))",
              boxShadow: "0 0 8px oklch(0.62 0.22 27 / 60%)",
            }}
          />
          {/* Tick marks */}
          {[25, 50, 75].map((pos) => (
            <span
              key={pos}
              className="absolute top-0 w-px h-full opacity-30"
              style={{
                left: `${pos}%`,
                background: "oklch(1 0 0 / 30%)",
              }}
              aria-hidden="true"
            />
          ))}
        </div>
      </div>

      {/* Secondary stats row */}
      <div className="grid grid-cols-3 gap-2">
        <StatPill
          icon={<TrendingUp className="w-3 h-3" />}
          label="Onay"
          value="62%"
          color="oklch(0.72 0.2 145)"
          bg="oklch(0.72 0.2 145 / 8%)"
        />
        <StatPill
          icon={<Eye className="w-3 h-3" />}
          label="Basın"
          value="Bağımsız"
          color="oklch(0.72 0.18 195)"
          bg="oklch(0.72 0.18 195 / 8%)"
        />
        <StatPill
          icon={<Users className="w-3 h-3" />}
          label="Ordu"
          value="Sadık"
          color="oklch(0.78 0.16 80)"
          bg="oklch(0.78 0.16 80 / 8%)"
        />
      </div>
    </section>
  )
}

function StatPill({
  icon,
  label,
  value,
  color,
  bg,
}: {
  icon: React.ReactNode
  label: string
  value: string
  color: string
  bg: string
}) {
  return (
    <div
      className="flex flex-col items-center gap-1 py-2 rounded-lg"
      style={{ background: bg, border: `1px solid ${color}30` }}
    >
      <span style={{ color }} aria-hidden="true">{icon}</span>
      <span className="text-[9px] uppercase tracking-widest font-semibold" style={{ color: "oklch(0.4 0.01 250)" }}>
        {label}
      </span>
      <span className="text-[11px] font-bold" style={{ color }}>
        {value}
      </span>
    </div>
  )
}
