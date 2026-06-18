"use client"

import { useState } from "react"
import {
  Users,
  Crosshair,
  Rocket,
  Plane,
  Ship,
  ChevronDown,
  ChevronUp,
  Minus,
} from "lucide-react"

/* ── Tank SVG icon (Lucide has no tank) ── */
function TankIcon({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="11" width="18" height="8" rx="2" />
      <circle cx="7" cy="19" r="2" />
      <circle cx="17" cy="19" r="2" />
      <path d="M10 11V8l2-2h4l2 2v3" />
      <line x1="3" y1="14" x2="21" y2="14" />
    </svg>
  )
}

interface Asset {
  id: string
  Icon: React.ElementType
  name: string
  count: string
  btnLabel: string
  cost: string
}

const assets: Asset[] = [
  { id: "soldier",  Icon: Users,      name: "Askere Al",                    count: "125.000", btnLabel: "Ordu Kur",    cost: "$1M"   },
  { id: "infantry", Icon: Crosshair,  name: "Piyade Ekipmanı ve Silahı",    count: "240.500", btnLabel: "Üret",        cost: "$500K" },
  { id: "tank",     Icon: TankIcon,   name: "Ana Muharebe Tankı",           count: "450",     btnLabel: "Sipariş Ver", cost: "$2.5M" },
  { id: "fighter",  Icon: Plane,      name: "Avcı Uçağı",                   count: "105",     btnLabel: "Sipariş Ver", cost: "$5M"   },
  { id: "bomber",   Icon: Rocket,     name: "Bombardıman Uçağı",            count: "12",      btnLabel: "Sipariş Ver", cost: "$8M"   },
  { id: "warship",  Icon: Ship,       name: "Savaş Gemisi",                 count: "15",      btnLabel: "Sipariş Ver", cost: "$15M"  },
]

export function KislaEnvanter() {
  const [open, setOpen] = useState(true)
  const [confirmId, setConfirmId] = useState<string | null>(null)

  function handleOrder(id: string) {
    if (confirmId === id) {
      setConfirmId(null)
    } else {
      setConfirmId(id)
    }
  }

  return (
    <div className="px-4">
      {/* Section heading — tappable toggle */}
      <button
        className="flex items-center justify-between w-full mb-3"
        onClick={() => setOpen((p) => !p)}
        aria-expanded={open}
        aria-controls="kisla-list"
      >
        <div className="flex items-center gap-2">
          <span
            className="w-1 h-4 rounded-full flex-shrink-0"
            style={{ background: "oklch(0.72 0.18 195)" }}
            aria-hidden="true"
          />
          <h2
            className="text-xs font-bold tracking-widest uppercase"
            style={{ color: "oklch(0.72 0.18 195)" }}
          >
            Kışla (Envanter &amp; Tedarik)
          </h2>
        </div>
        {open ? (
          <ChevronUp className="w-4 h-4" style={{ color: "oklch(0.42 0.01 250)" }} aria-hidden="true" />
        ) : (
          <ChevronDown className="w-4 h-4" style={{ color: "oklch(0.42 0.01 250)" }} aria-hidden="true" />
        )}
      </button>

      {open && (
        <div
          id="kisla-list"
          className="rounded-lg overflow-hidden"
          style={{
            background: "oklch(0.13 0.015 250)",
            border: "1px solid oklch(1 0 0 / 8%)",
          }}
        >
          {assets.map((asset, i) => {
            const Icon = asset.Icon
            const isConfirm = confirmId === asset.id
            const isLast = i === assets.length - 1

            return (
              <div key={asset.id}>
                <div className="flex items-center gap-3 px-4 py-3">
                  {/* Icon */}
                  <div
                    className="w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "oklch(0.72 0.18 195 / 10%)",
                      border: "1px solid oklch(0.72 0.18 195 / 20%)",
                    }}
                  >
                    <Icon
                      className="w-4 h-4"
                      style={{ color: "oklch(0.72 0.18 195)" }}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Name + count */}
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-[11px] font-semibold leading-tight truncate"
                      style={{ color: "oklch(0.85 0.005 250)" }}
                    >
                      {asset.name}
                    </p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Minus
                        className="w-2.5 h-2.5"
                        style={{ color: "oklch(0.38 0.01 250)" }}
                        aria-hidden="true"
                      />
                      <span
                        className="text-[9px] font-mono"
                        style={{ color: "oklch(0.48 0.01 250)" }}
                      >
                        Mevcut:{" "}
                        <span style={{ color: "oklch(0.72 0.18 195)" }}>
                          {asset.count}
                        </span>
                      </span>
                    </div>
                  </div>

                  {/* Order button */}
                  <button
                    onClick={() => handleOrder(asset.id)}
                    className="flex-shrink-0 px-2.5 py-1.5 rounded-md text-[9px] font-bold tracking-wide uppercase transition-all duration-150 active:scale-95"
                    style={
                      isConfirm
                        ? {
                            background: "oklch(0.62 0.22 27 / 20%)",
                            border: "1px solid oklch(0.62 0.22 27 / 60%)",
                            color: "oklch(0.70 0.22 27)",
                          }
                        : {
                            background: "oklch(0.72 0.18 195 / 12%)",
                            border: "1px solid oklch(0.72 0.18 195 / 35%)",
                            color: "oklch(0.72 0.18 195)",
                          }
                    }
                    aria-label={`${asset.btnLabel} — ${asset.cost}`}
                  >
                    {isConfirm ? "ONAYLA?" : asset.btnLabel}
                    <span
                      className="block text-[8px] font-mono mt-0.5 font-normal tracking-normal"
                      style={{
                        color: isConfirm
                          ? "oklch(0.62 0.22 27 / 80%)"
                          : "oklch(0.52 0.12 195)",
                      }}
                    >
                      -{asset.cost}
                    </span>
                  </button>
                </div>

                {/* Row divider */}
                {!isLast && (
                  <div
                    className="mx-4"
                    style={{ height: "1px", background: "oklch(1 0 0 / 5%)" }}
                    aria-hidden="true"
                  />
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
