"use client"

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { TrendingUp, AlertTriangle } from "lucide-react"

/* ── GDP growth data (6 months) ── */
const gdpData = [
  { ay: "Oca", oran: 1.2 },
  { ay: "Şub", oran: 1.8 },
  { ay: "Mar", oran: 2.1 },
  { ay: "Nis", oran: 2.9 },
  { ay: "May", oran: 3.3 },
  { ay: "Haz", oran: 3.8 },
]

/* Colour tokens */
const C = {
  cyan:       "oklch(0.72 0.18 195)",
  cyanDim:    "oklch(0.72 0.18 195 / 18%)",
  green:      "oklch(0.72 0.2 145)",
  greenDim:   "oklch(0.72 0.2 145 / 10%)",
  red:        "oklch(0.62 0.22 27)",
  redDim:     "oklch(0.62 0.22 27 / 18%)",
  yellow:     "oklch(0.82 0.18 90)",
  yellowDim:  "oklch(0.82 0.18 90 / 14%)",
  panel:      "oklch(0.13 0.015 250)",
  border:     "oklch(1 0 0 / 8%)",
  muted:      "oklch(0.38 0.01 250)",
  dim:        "oklch(0.3 0.01 250)",
  fg:         "oklch(0.92 0.005 250)",
  fgSub:      "oklch(0.6 0.01 250)",
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span
        className="w-0.5 h-4 rounded-full"
        style={{ background: C.cyan }}
        aria-hidden="true"
      />
      <span
        className="text-[10px] font-mono font-semibold tracking-widest uppercase"
        style={{ color: C.muted }}
      >
        {children}
      </span>
    </div>
  )
}

/* Custom tooltip */
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div
      className="px-2.5 py-1.5 rounded-md text-xs font-mono"
      style={{
        background: "oklch(0.16 0.015 250)",
        border: `1px solid ${C.cyan}40`,
        color: C.green,
      }}
    >
      <span style={{ color: C.fgSub }}>{label}: </span>
      <strong>%{payload[0].value}</strong>
    </div>
  )
}

export function EkonomiCharts() {
  /* Supply-demand needle position: 0 = far left (shortage), 100 = far right (surplus) */
  /* 35 = slightly left of center → high demand / supply shortage */
  const needlePos = 35

  return (
    <div className="px-4 flex flex-col gap-4">

      {/* ── 1. GDP Area Chart ── */}
      <div
        className="rounded-xl p-4"
        style={{ background: C.panel, border: `1px solid ${C.border}` }}
      >
        <SectionLabel>İSTATİSTİKLER &amp; GRAFİKLER</SectionLabel>

        {/* Chart header */}
        <div className="flex items-center justify-between mb-3">
          <div>
            <p
              className="text-[11px] font-semibold tracking-wide"
              style={{ color: C.fg }}
            >
              GSYİH Yıllık Büyüme Oranı
            </p>
            <p
              className="text-[9px] font-mono mt-0.5"
              style={{ color: C.dim }}
            >
              Son 6 Ay — Güncel Veri
            </p>
          </div>
          <div
            className="flex items-center gap-1 px-2.5 py-1 rounded-md"
            style={{
              background: C.greenDim,
              border: `1px solid oklch(0.72 0.2 145 / 30%)`,
            }}
          >
            <TrendingUp
              className="w-3 h-3"
              style={{ color: C.green }}
              aria-hidden="true"
            />
            <span
              className="text-sm font-bold font-mono"
              style={{
                color: C.green,
                textShadow: `0 0 8px ${C.green}60`,
              }}
            >
              +%3.8
            </span>
          </div>
        </div>

        {/* Chart */}
        <div style={{ height: 110 }} aria-label="GSYİH büyüme grafiği">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={gdpData}
              margin={{ top: 6, right: 4, left: -28, bottom: 0 }}
            >
              <defs>
                <linearGradient id="gdpGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor="oklch(0.72 0.2 145)"
                    stopOpacity={0.28}
                  />
                  <stop
                    offset="100%"
                    stopColor="oklch(0.72 0.2 145)"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="ay"
                tick={{ fill: "oklch(0.38 0.01 250)", fontSize: 9, fontFamily: "monospace" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "oklch(0.38 0.01 250)", fontSize: 9, fontFamily: "monospace" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `%${v}`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="oran"
                stroke="oklch(0.72 0.2 145)"
                strokeWidth={2}
                fill="url(#gdpGrad)"
                dot={false}
                activeDot={{
                  r: 4,
                  fill: "oklch(0.72 0.2 145)",
                  stroke: "oklch(0.09 0.01 250)",
                  strokeWidth: 2,
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── 2. Supply-Demand Gauge ── */}
      <div
        className="rounded-xl p-4"
        style={{ background: C.panel, border: `1px solid ${C.border}` }}
      >
        <p
          className="text-[11px] font-semibold tracking-wide mb-1"
          style={{ color: C.fg }}
        >
          Piyasa Arz-Talep Dengesi
        </p>

        {/* Labels */}
        <div className="flex items-center justify-between mb-2">
          <span
            className="text-[8px] font-mono"
            style={{ color: C.red }}
          >
            Kıtlık / Arz Eksikliği
          </span>
          <span
            className="text-[8px] font-mono"
            style={{ color: C.muted }}
          >
            Aşırı Üretim / Talep Eksikliği
          </span>
        </div>

        {/* Meter track */}
        <div className="relative" aria-label={`Arz-Talep Dengesi: ${needlePos}%`}>
          {/* Track */}
          <div
            className="relative h-4 rounded-full overflow-hidden"
            style={{
              background:
                "linear-gradient(to right, oklch(0.62 0.22 27 / 40%) 0%, oklch(0.82 0.18 90 / 30%) 45%, oklch(0.72 0.2 145 / 30%) 100%)",
              border: `1px solid oklch(1 0 0 / 10%)`,
            }}
          >
            {/* Center divider */}
            <div
              className="absolute top-0 bottom-0 w-px"
              style={{
                left: "50%",
                background: "oklch(1 0 0 / 20%)",
              }}
              aria-hidden="true"
            />
            {/* Filled portion */}
            <div
              className="absolute top-0 left-0 bottom-0 rounded-full"
              style={{
                width: `${needlePos}%`,
                background:
                  "linear-gradient(to right, oklch(0.62 0.22 27 / 60%) 0%, oklch(0.68 0.19 50 / 70%) 100%)",
              }}
              aria-hidden="true"
            />
          </div>

          {/* Needle */}
          <div
            className="absolute -top-1 -bottom-1 w-0.5 rounded-full"
            style={{
              left: `calc(${needlePos}% - 1px)`,
              background: C.red,
              boxShadow: `0 0 6px ${C.red}`,
            }}
            aria-hidden="true"
          />
          {/* Needle cap */}
          <div
            className="absolute w-2.5 h-2.5 rounded-full border-2 -top-0.5"
            style={{
              left: `calc(${needlePos}% - 5px)`,
              background: C.red,
              borderColor: "oklch(0.09 0.01 250)",
              boxShadow: `0 0 8px ${C.red}`,
            }}
            aria-hidden="true"
          />
        </div>

        {/* Alert note */}
        <div
          className="flex items-center gap-2 mt-3 px-2.5 py-1.5 rounded-md"
          style={{
            background: C.redDim,
            border: `1px solid oklch(0.62 0.22 27 / 30%)`,
          }}
        >
          <AlertTriangle
            className="w-3 h-3 shrink-0"
            style={{ color: C.red }}
            aria-hidden="true"
          />
          <span
            className="text-[9px] font-mono"
            style={{ color: C.red }}
          >
            Piyasada Mala Talep Çok Yüksek — Fiyatlar Artıyor
          </span>
        </div>
      </div>

      {/* ── 3. Econometrics Mini Cards ── */}
      <div className="grid grid-cols-3 gap-2">
        {/* İşsizlik */}
        <div
          className="rounded-xl p-3 flex flex-col gap-1"
          style={{ background: C.panel, border: `1px solid ${C.border}` }}
        >
          <span
            className="text-[8px] font-mono uppercase tracking-wide leading-tight"
            style={{ color: C.muted }}
          >
            İşsizlik Oranı
          </span>
          <span
            className="text-lg font-bold font-mono leading-none"
            style={{
              color: C.yellow,
              textShadow: `0 0 10px ${C.yellow}50`,
            }}
          >
            %11.2
          </span>
          <div
            className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-sm w-fit mt-0.5"
            style={{
              background: C.yellowDim,
              border: `1px solid oklch(0.82 0.18 90 / 30%)`,
            }}
          >
            <AlertTriangle
              className="w-2 h-2"
              style={{ color: C.yellow }}
              aria-hidden="true"
            />
            <span
              className="text-[7px] font-mono"
              style={{ color: C.yellow }}
            >
              UYARI
            </span>
          </div>
        </div>

        {/* Politika Faizi */}
        <div
          className="rounded-xl p-3 flex flex-col gap-1"
          style={{ background: C.panel, border: `1px solid ${C.border}` }}
        >
          <span
            className="text-[8px] font-mono uppercase tracking-wide leading-tight"
            style={{ color: C.muted }}
          >
            Politika Faizi
          </span>
          <span
            className="text-lg font-bold font-mono leading-none"
            style={{
              color: C.cyan,
              textShadow: `0 0 10px ${C.cyan}50`,
            }}
          >
            %42.0
          </span>
          <span
            className="text-[7px] font-mono mt-0.5"
            style={{ color: C.dim }}
          >
            TCMB Kararı
          </span>
        </div>

        {/* Para Arzı M2 */}
        <div
          className="rounded-xl p-3 flex flex-col gap-1"
          style={{ background: C.panel, border: `1px solid ${C.border}` }}
        >
          <span
            className="text-[8px] font-mono uppercase tracking-wide leading-tight"
            style={{ color: C.muted }}
          >
            Para Arzı (M2)
          </span>
          <span
            className="text-lg font-bold font-mono leading-none"
            style={{ color: C.fg }}
          >
            ₺1.2T
          </span>
          <span
            className="text-[7px] font-mono mt-0.5"
            style={{ color: C.dim }}
          >
            +%3.1 Bu Ay
          </span>
        </div>
      </div>
    </div>
  )
}
