"use client"

import { useState } from "react"
import { AlertTriangle, Zap, Minus, Plus } from "lucide-react"

const C = {
  cyan:       "oklch(0.72 0.18 195)",
  cyanDim:    "oklch(0.72 0.18 195 / 15%)",
  green:      "oklch(0.72 0.2 145)",
  red:        "oklch(0.62 0.22 27)",
  redDim:     "oklch(0.62 0.22 27 / 18%)",
  orange:     "oklch(0.68 0.19 50)",
  orangeDim:  "oklch(0.68 0.19 50 / 15%)",
  panel:      "oklch(0.13 0.015 250)",
  panelDeep:  "oklch(0.10 0.012 250)",
  border:     "oklch(1 0 0 / 8%)",
  muted:      "oklch(0.38 0.01 250)",
  dim:        "oklch(0.3 0.01 250)",
  fg:         "oklch(0.92 0.005 250)",
  fgSub:      "oklch(0.6 0.01 250)",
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

/* Hazard stripe pattern for dangerous actions */
function HazardStripe() {
  return (
    <div
      className="absolute inset-0 rounded-xl opacity-[0.06] pointer-events-none"
      style={{
        backgroundImage:
          "repeating-linear-gradient(-45deg, oklch(0.68 0.19 50) 0px, oklch(0.68 0.19 50) 4px, transparent 4px, transparent 12px)",
      }}
      aria-hidden="true"
    />
  )
}

export function MerkezBankasi() {
  const [printAmount, setPrintAmount] = useState("500.000.000")
  const [confirmPrint, setConfirmPrint] = useState(false)
  const [confirmDist, setConfirmDist] = useState(false)

  function formatAmount(raw: string) {
    const num = raw.replace(/\D/g, "")
    return num.replace(/\B(?=(\d{3})+(?!\d))/g, ".")
  }

  return (
    <div className="px-4 flex flex-col gap-4">
      <SectionLabel>Merkez Bankası Müdahaleleri</SectionLabel>

      {/* ── 1. Para Basma ── */}
      <div
        className="relative rounded-xl overflow-hidden"
        style={{
          background: C.panel,
          border: `1px solid oklch(0.68 0.19 50 / 35%)`,
        }}
      >
        <HazardStripe />
        <div className="relative z-10 p-4">
          {/* Title row */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div
                className="w-6 h-6 rounded-md flex items-center justify-center"
                style={{ background: C.orangeDim, border: `1px solid oklch(0.68 0.19 50 / 35%)` }}
              >
                <Zap className="w-3.5 h-3.5" style={{ color: C.orange }} aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold tracking-wide" style={{ color: C.fg }}>
                  Para Basma
                </p>
                <p className="text-[8px] font-mono" style={{ color: C.dim }}>
                  Doğrudan Para Arzı Müdahalesi
                </p>
              </div>
            </div>
            {/* Danger badge */}
            <div
              className="px-2 py-0.5 rounded-sm text-[8px] font-bold font-mono tracking-widest uppercase"
              style={{
                background: C.orangeDim,
                border: `1px solid oklch(0.68 0.19 50 / 40%)`,
                color: C.orange,
              }}
            >
              TEHLİKELİ
            </div>
          </div>

          {/* Amount input */}
          <div className="mb-3">
            <label
              htmlFor="printAmount"
              className="block text-[9px] font-mono mb-1.5 tracking-wider uppercase"
              style={{ color: C.muted }}
            >
              Basılacak Miktar (₺)
            </label>
            <div
              className="flex items-center rounded-lg px-3 py-2 gap-2"
              style={{
                background: C.panelDeep,
                border: `1px solid oklch(0.68 0.19 50 / 30%)`,
              }}
            >
              <span className="text-sm font-bold font-mono" style={{ color: C.orange }}>₺</span>
              <input
                id="printAmount"
                type="text"
                value={printAmount}
                onChange={(e) => setPrintAmount(formatAmount(e.target.value))}
                className="flex-1 bg-transparent text-sm font-mono font-bold outline-none min-w-0"
                style={{ color: C.fg }}
                aria-label="Basılacak para miktarı"
              />
            </div>
          </div>

          {/* Quick presets */}
          <div className="flex gap-1.5 mb-3">
            {["100M", "500M", "1 Milyar", "5 Milyar"].map((preset) => (
              <button
                key={preset}
                onClick={() => {
                  const map: Record<string, string> = {
                    "100M": "100.000.000",
                    "500M": "500.000.000",
                    "1 Milyar": "1.000.000.000",
                    "5 Milyar": "5.000.000.000",
                  }
                  setPrintAmount(map[preset])
                }}
                className="px-2 py-1 rounded-md text-[8px] font-mono font-semibold transition-all active:scale-95"
                style={{
                  background: C.panelDeep,
                  border: `1px solid oklch(1 0 0 / 10%)`,
                  color: C.muted,
                }}
              >
                {preset}
              </button>
            ))}
          </div>

          {/* PARA BAS button */}
          {!confirmPrint ? (
            <button
              onClick={() => setConfirmPrint(true)}
              className="w-full relative rounded-lg py-2.5 font-bold text-xs tracking-widest uppercase transition-all active:scale-[0.98]"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.68 0.19 50 / 80%) 0%, oklch(0.62 0.22 27 / 80%) 100%)",
                border: `1px solid oklch(0.68 0.19 50 / 60%)`,
                color: "oklch(0.95 0.005 250)",
                boxShadow: `0 0 16px oklch(0.68 0.19 50 / 25%)`,
                letterSpacing: "0.15em",
              }}
            >
              PARA BAS
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={() => setConfirmPrint(false)}
                className="flex-1 rounded-lg py-2 text-xs font-mono font-semibold transition-all active:scale-[0.98]"
                style={{
                  background: C.panelDeep,
                  border: `1px solid oklch(1 0 0 / 12%)`,
                  color: C.muted,
                }}
              >
                İPTAL
              </button>
              <button
                onClick={() => setConfirmPrint(false)}
                className="flex-1 rounded-lg py-2 text-xs font-bold tracking-wider uppercase transition-all active:scale-[0.98]"
                style={{
                  background: C.orangeDim,
                  border: `1px solid oklch(0.68 0.19 50 / 50%)`,
                  color: C.orange,
                }}
              >
                ONAYLA
              </button>
            </div>
          )}

          {/* Warning micro-text */}
          <div className="flex items-start gap-1.5 mt-2.5">
            <AlertTriangle className="w-3 h-3 shrink-0 mt-px" style={{ color: C.orange }} aria-hidden="true" />
            <p className="text-[8px] font-mono leading-relaxed" style={{ color: C.dim }}>
              Risk: Hiperenflasyon ve Para Biriminde Değer Kaybı. Bu işlem geri alınamaz.
            </p>
          </div>
        </div>
      </div>

      {/* ── 2. Helikopter Para ── */}
      <div
        className="relative rounded-xl overflow-hidden"
        style={{
          background: C.panel,
          border: `1px solid oklch(0.62 0.22 27 / 40%)`,
        }}
      >
        <HazardStripe />
        {/* Pulsing red top border */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: C.red, boxShadow: `0 0 6px ${C.red}` }}
          aria-hidden="true"
        />

        <div className="relative z-10 p-4">
          {/* Title row */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div
                className="w-6 h-6 rounded-md flex items-center justify-center"
                style={{ background: C.redDim, border: `1px solid oklch(0.62 0.22 27 / 35%)` }}
              >
                <span className="text-xs" aria-hidden="true">🚁</span>
              </div>
              <div>
                <p className="text-xs font-bold tracking-wide" style={{ color: C.fg }}>
                  Halka Para Dağıt
                </p>
                <p className="text-[8px] font-mono" style={{ color: C.dim }}>
                  Helikopter Para Politikası
                </p>
              </div>
            </div>
            <div
              className="px-2 py-0.5 rounded-sm text-[8px] font-bold font-mono tracking-widest uppercase flex items-center gap-1"
              style={{
                background: C.redDim,
                border: `1px solid oklch(0.62 0.22 27 / 40%)`,
                color: C.red,
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: C.red }}
                aria-hidden="true"
              />
              KRİTİK
            </div>
          </div>

          {/* Risk rows */}
          <div
            className="rounded-lg p-2.5 mb-3 flex flex-col gap-1.5"
            style={{
              background: C.panelDeep,
              border: `1px solid oklch(1 0 0 / 8%)`,
            }}
          >
            <div className="flex items-center gap-1.5">
              <AlertTriangle className="w-2.5 h-2.5 shrink-0" style={{ color: C.orange }} aria-hidden="true" />
              <span className="text-[8px] font-mono" style={{ color: C.dim }}>
                Risk: Hiperenflasyon ve Karaborsada Artış
              </span>
            </div>
            <div className="h-px" style={{ background: "oklch(1 0 0 / 6%)" }} aria-hidden="true" />
            <div className="flex items-start gap-1.5">
              <Zap className="w-2.5 h-2.5 shrink-0 mt-px" style={{ color: C.cyan }} aria-hidden="true" />
              <span className="text-[8px] font-mono leading-relaxed" style={{ color: C.dim }}>
                Geçici Onay Oranı{" "}
                <span style={{ color: C.green, fontWeight: 700 }}>+%15</span>
                {" "}artışı, Kalıcı Enflasyon Patlaması{" "}
                <span style={{ color: C.red, fontWeight: 700 }}>+%10</span>
              </span>
            </div>
          </div>

          {/* FONLARI SERBEST BIRAK */}
          {!confirmDist ? (
            <button
              onClick={() => setConfirmDist(true)}
              className="w-full rounded-lg py-2.5 font-bold text-xs tracking-widest uppercase transition-all active:scale-[0.98]"
              style={{
                background: C.redDim,
                border: `2px solid oklch(0.62 0.22 27 / 55%)`,
                color: C.red,
                boxShadow: `0 0 16px oklch(0.62 0.22 27 / 20%)`,
                letterSpacing: "0.12em",
              }}
            >
              FONLARI SERBEST BIRAK
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={() => setConfirmDist(false)}
                className="flex-1 rounded-lg py-2 text-xs font-mono font-semibold transition-all active:scale-[0.98]"
                style={{
                  background: C.panelDeep,
                  border: `1px solid oklch(1 0 0 / 12%)`,
                  color: C.muted,
                }}
              >
                İPTAL
              </button>
              <button
                onClick={() => setConfirmDist(false)}
                className="flex-1 rounded-lg py-2 text-xs font-bold tracking-wider uppercase transition-all active:scale-[0.98]"
                style={{
                  background: C.redDim,
                  border: `1px solid oklch(0.62 0.22 27 / 60%)`,
                  color: C.red,
                }}
              >
                ONAYLA
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
