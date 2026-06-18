"use client"

import { AlertTriangle } from "lucide-react"

const bars = [
  { label: "Sağlık", value: 22, sublabel: "Kritik — Yaralı Tedavi Kapasitesi Yetersiz" },
  { label: "Yemek",  value: 18, sublabel: "Kritik — İaşe Zinciri Çökmüş" },
  { label: "Lojistik", value: 28, sublabel: "Düşük — Cephane & Yakıt Eksik" },
]

function barColor(v: number) {
  if (v < 25) return "oklch(0.62 0.22 27)"       // red
  if (v < 50) return "oklch(0.68 0.19 50)"        // orange
  return "oklch(0.72 0.2 145)"                    // green
}

export function BirlikMemnuniyeti() {
  return (
    <div className="px-4">
      {/* Section heading */}
      <div className="flex items-center gap-2 mb-3">
        <span
          className="w-1 h-4 rounded-full flex-shrink-0"
          style={{ background: "oklch(0.72 0.18 195)" }}
          aria-hidden="true"
        />
        <h2
          className="text-xs font-bold tracking-widest uppercase"
          style={{ color: "oklch(0.72 0.18 195)" }}
        >
          Birlik Memnuniyeti &amp; Sadakat
        </h2>
      </div>

      {/* Progress bars panel */}
      <div
        className="rounded-lg px-4 py-3 mb-3 flex flex-col gap-3"
        style={{
          background: "oklch(0.13 0.015 250)",
          border: "1px solid oklch(1 0 0 / 8%)",
        }}
      >
        {bars.map((bar) => (
          <div key={bar.label}>
            <div className="flex items-center justify-between mb-1">
              <span
                className="text-[10px] font-mono font-semibold tracking-wide"
                style={{ color: "oklch(0.65 0.01 250)" }}
              >
                {bar.label}
              </span>
              <span
                className="text-[10px] font-mono font-bold"
                style={{ color: barColor(bar.value) }}
              >
                %{bar.value}
              </span>
            </div>
            {/* Track */}
            <div
              className="w-full h-1.5 rounded-full overflow-hidden"
              style={{ background: "oklch(1 0 0 / 6%)" }}
              role="meter"
              aria-valuenow={bar.value}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={bar.label}
            >
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${bar.value}%`,
                  background: barColor(bar.value),
                  boxShadow: `0 0 6px ${barColor(bar.value)} / 50%`,
                }}
              />
            </div>
            <p
              className="text-[8px] font-mono mt-0.5"
              style={{ color: "oklch(0.38 0.01 250)" }}
            >
              {bar.sublabel}
            </p>
          </div>
        ))}
      </div>

      {/* CRITICAL hazard alert */}
      <div
        className="rounded-lg px-4 py-3 relative overflow-hidden"
        style={{
          background: "oklch(0.62 0.22 27 / 8%)",
          border: "1px solid oklch(0.62 0.22 27 / 55%)",
        }}
      >
        {/* Hazard stripe top bar */}
        <div
          className="absolute top-0 left-0 right-0 h-1"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, oklch(0.62 0.22 27 / 70%) 0px, oklch(0.62 0.22 27 / 70%) 8px, oklch(0.62 0.22 27 / 15%) 8px, oklch(0.62 0.22 27 / 15%) 16px)",
          }}
          aria-hidden="true"
        />
        <div className="flex items-start gap-2.5 mt-1">
          <AlertTriangle
            className="w-4 h-4 flex-shrink-0 mt-0.5"
            style={{ color: "oklch(0.68 0.22 27)" }}
            aria-hidden="true"
          />
          <div>
            <p
              className="text-xs font-black tracking-wide uppercase leading-tight"
              style={{
                color: "oklch(0.70 0.22 27)",
                textShadow: "0 0 12px oklch(0.62 0.22 27 / 50%)",
              }}
            >
              {"⚠ KRİTİK RİSK: DARBE PLANLANIYOR!"}
            </p>
            <p
              className="text-[9px] font-mono mt-1 leading-relaxed"
              style={{ color: "oklch(0.52 0.01 250)" }}
            >
              Ordu memnuniyeti kritik seviyelerin altında. Askeri müdahale riski
              yüksek. Derhal lojistik ve sağlık destek gönderin.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
