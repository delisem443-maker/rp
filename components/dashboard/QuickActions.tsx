"use client"

import { Gavel, Handshake, ScrollText, Zap } from "lucide-react"

const actions = [
  {
    icon: <Gavel className="w-5 h-5" aria-hidden="true" />,
    label: "Kanun\nÇıkar",
    color: "oklch(0.72 0.18 195)",
    bg: "oklch(0.72 0.18 195 / 10%)",
    border: "oklch(0.72 0.18 195 / 25%)",
  },
  {
    icon: <Handshake className="w-5 h-5" aria-hidden="true" />,
    label: "Antlaşma\nİmzala",
    color: "oklch(0.78 0.16 80)",
    bg: "oklch(0.78 0.16 80 / 10%)",
    border: "oklch(0.78 0.16 80 / 25%)",
  },
  {
    icon: <ScrollText className="w-5 h-5" aria-hidden="true" />,
    label: "Bütçe\nDüzenle",
    color: "oklch(0.65 0.2 290)",
    bg: "oklch(0.65 0.2 290 / 10%)",
    border: "oklch(0.65 0.2 290 / 25%)",
  },
  {
    icon: <Zap className="w-5 h-5" aria-hidden="true" />,
    label: "Acil\nKararnâme",
    color: "oklch(0.62 0.22 27)",
    bg: "oklch(0.62 0.22 27 / 10%)",
    border: "oklch(0.62 0.22 27 / 25%)",
  },
]

export function QuickActions() {
  return (
    <section className="px-4" aria-label="Hızlı Eylemler">
      <div className="flex items-center justify-between mb-3">
        <span
          className="text-[11px] font-semibold tracking-widest uppercase"
          style={{ color: "oklch(0.52 0.01 250)" }}
        >
          Hızlı Eylemler
        </span>
      </div>
      <div className="grid grid-cols-4 gap-2" role="list">
        {actions.map((action) => (
          <button
            key={action.label}
            className="flex flex-col items-center gap-2 py-3 rounded-xl transition-opacity active:opacity-70"
            style={{
              background: action.bg,
              border: `1px solid ${action.border}`,
            }}
            role="listitem"
            aria-label={action.label.replace("\n", " ")}
          >
            <span style={{ color: action.color }}>{action.icon}</span>
            <span
              className="text-[9px] font-semibold text-center leading-tight uppercase tracking-wide whitespace-pre-line"
              style={{ color: "oklch(0.6 0.01 250)" }}
            >
              {action.label}
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
