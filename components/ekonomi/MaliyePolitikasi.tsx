"use client"

import { useState } from "react"
import { Minus, Plus, Info } from "lucide-react"

const C = {
  cyan:      "oklch(0.72 0.18 195)",
  cyanDim:   "oklch(0.72 0.18 195 / 15%)",
  green:     "oklch(0.72 0.2 145)",
  red:       "oklch(0.62 0.22 27)",
  orange:    "oklch(0.68 0.19 50)",
  panel:     "oklch(0.13 0.015 250)",
  panelDeep: "oklch(0.10 0.012 250)",
  border:    "oklch(1 0 0 / 8%)",
  muted:     "oklch(0.38 0.01 250)",
  dim:       "oklch(0.3 0.01 250)",
  fg:        "oklch(0.92 0.005 250)",
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span className="w-0.5 h-4 rounded-full" style={{ background: C.cyan }} aria-hidden="true" />
      <span className="text-[10px] font-mono font-semibold tracking-widest uppercase" style={{ color: C.muted }}>
        {children}
      </span>
    </div>
  )
}

interface TaxSliderProps {
  label: string
  note: string
  initial: number
  min?: number
  max?: number
  step?: number
  noteColor?: string
}

function TaxSlider({
  label,
  note,
  initial,
  min = 0,
  max = 60,
  step = 1,
  noteColor,
}: TaxSliderProps) {
  const [value, setValue] = useState(initial)

  const trackPct = ((value - min) / (max - min)) * 100

  /* Track colour gradient based on level */
  const trackColor =
    value <= 20
      ? "oklch(0.72 0.2 145)"       /* green — low tax */
      : value <= 35
      ? "oklch(0.72 0.18 195)"      /* cyan — moderate */
      : "oklch(0.62 0.22 27)"       /* red  — high tax */

  return (
    <div
      className="rounded-xl p-4"
      style={{ background: C.panel, border: `1px solid ${C.border}` }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-[11px] font-semibold tracking-wide" style={{ color: C.fg }}>
          {label}
        </span>
        <div
          className="px-2.5 py-0.5 rounded-md font-bold font-mono text-sm"
          style={{
            background: `${trackColor}18`,
            border: `1px solid ${trackColor}40`,
            color: trackColor,
            textShadow: `0 0 8px ${trackColor}50`,
          }}
        >
          %{value}
        </div>
      </div>

      {/* Stepper + Slider row */}
      <div className="flex items-center gap-3">
        {/* Minus stepper */}
        <button
          onClick={() => setValue((v) => Math.max(min, v - step))}
          className="w-7 h-7 rounded-md flex items-center justify-center shrink-0 transition-all active:scale-90"
          style={{
            background: C.panelDeep,
            border: `1px solid oklch(1 0 0 / 12%)`,
            color: C.muted,
          }}
          aria-label={`${label} azalt`}
        >
          <Minus className="w-3 h-3" />
        </button>

        {/* Track */}
        <div className="relative flex-1 flex items-center" style={{ height: 28 }}>
          {/* Rail background */}
          <div
            className="absolute left-0 right-0 h-1.5 rounded-full"
            style={{ background: "oklch(1 0 0 / 8%)" }}
          />
          {/* Filled portion */}
          <div
            className="absolute left-0 h-1.5 rounded-full transition-all duration-150"
            style={{
              width: `${trackPct}%`,
              background: `linear-gradient(to right, ${trackColor}80, ${trackColor})`,
            }}
            aria-hidden="true"
          />
          {/* Tick marks */}
          {[25, 50, 75].map((t) => (
            <div
              key={t}
              className="absolute w-px h-2 -translate-y-0.5"
              style={{
                left: `${t}%`,
                background: "oklch(1 0 0 / 15%)",
              }}
              aria-hidden="true"
            />
          ))}
          {/* Thumb */}
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            className="absolute inset-0 w-full opacity-0 cursor-pointer"
            aria-label={label}
            aria-valuemin={min}
            aria-valuemax={max}
            aria-valuenow={value}
          />
          <div
            className="absolute w-4 h-4 rounded-full border-2 transition-all duration-150"
            style={{
              left: `calc(${trackPct}% - 8px)`,
              background: trackColor,
              borderColor: "oklch(0.09 0.01 250)",
              boxShadow: `0 0 8px ${trackColor}70`,
            }}
            aria-hidden="true"
          />
        </div>

        {/* Plus stepper */}
        <button
          onClick={() => setValue((v) => Math.min(max, v + step))}
          className="w-7 h-7 rounded-md flex items-center justify-center shrink-0 transition-all active:scale-90"
          style={{
            background: C.panelDeep,
            border: `1px solid oklch(1 0 0 / 12%)`,
            color: C.muted,
          }}
          aria-label={`${label} artır`}
        >
          <Plus className="w-3 h-3" />
        </button>
      </div>

      {/* Note */}
      <div className="flex items-center gap-1.5 mt-2.5">
        <Info className="w-2.5 h-2.5 shrink-0" style={{ color: C.muted }} aria-hidden="true" />
        <p
          className="text-[8px] font-mono"
          style={{ color: noteColor ?? C.dim }}
        >
          {note}
        </p>
      </div>
    </div>
  )
}

export function MaliyePolitikasi() {
  return (
    <div className="px-4 flex flex-col gap-3">
      <SectionLabel>Maliye Politikası &amp; Vergi Ayarları</SectionLabel>

      <TaxSlider
        label="Gelir Vergisi (Halk)"
        note="Halkın Alım Gücü Etkilenir — Yüksek vergi tüketimi düşürür."
        initial={22}
        noteColor="oklch(0.68 0.19 50)"
      />
      <TaxSlider
        label="Kurumlar Vergisi (Fabrikalar)"
        note="Şirket Yatırımlarını ve Grev Riskini Etkiler."
        initial={30}
        noteColor="oklch(0.62 0.22 27)"
      />
      <TaxSlider
        label="KDV / Tüketim Vergisi"
        note="Hazine Gelirini Hızlandırır — Enflasyonu tetikleyebilir."
        initial={18}
        noteColor="oklch(0.72 0.18 195)"
      />
    </div>
  )
}
