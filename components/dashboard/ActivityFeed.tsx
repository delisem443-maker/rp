"use client"

import { AlertCircle, CheckCircle2, Clock, ArrowRight } from "lucide-react"

const events = [
  {
    id: 1,
    type: "alert",
    title: "Merkez Bankası Faiz Kararı",
    desc: "Faiz oranı %42'de sabit tutuldu.",
    time: "2s önce",
    color: "oklch(0.68 0.19 50)",
  },
  {
    id: 2,
    type: "success",
    title: "NATO Zirvesi Onaylandı",
    desc: "Türkiye delegasyonu davet edildi.",
    time: "1s önce",
    color: "oklch(0.72 0.2 145)",
  },
  {
    id: 3,
    type: "pending",
    title: "Meclis Bütçe Oylaması",
    desc: "Oylamanın tamamlanması bekleniyor.",
    time: "3s önce",
    color: "oklch(0.72 0.18 195)",
  },
  {
    id: 4,
    type: "alert",
    title: "Muhalefet Gensoru Verdi",
    desc: "Ekonomi Bakanı hakkında gensoru açıldı.",
    time: "5s önce",
    color: "oklch(0.62 0.22 27)",
  },
]

const iconMap = {
  alert: AlertCircle,
  success: CheckCircle2,
  pending: Clock,
}

export function ActivityFeed() {
  return (
    <section className="px-4" aria-label="Son Olaylar">
      <div className="flex items-center justify-between mb-3">
        <span
          className="text-[11px] font-semibold tracking-widest uppercase"
          style={{ color: "oklch(0.52 0.01 250)" }}
        >
          Son Olaylar
        </span>
        <button
          className="flex items-center gap-1 text-[10px] font-medium"
          style={{ color: "oklch(0.72 0.18 195)" }}
          aria-label="Tüm olayları gör"
        >
          Tümü <ArrowRight className="w-2.5 h-2.5" aria-hidden="true" />
        </button>
      </div>

      <div
        className="rounded-xl overflow-hidden"
        style={{
          background: "oklch(0.13 0.015 250)",
          border: "1px solid oklch(1 0 0 / 8%)",
        }}
        role="list"
        aria-label="Olay listesi"
      >
        {events.map((event, i) => {
          const Icon = iconMap[event.type as keyof typeof iconMap]
          return (
            <div
              key={event.id}
              className="flex items-start gap-3 px-3 py-3 transition-colors"
              style={{
                borderBottom:
                  i < events.length - 1
                    ? "1px solid oklch(1 0 0 / 5%)"
                    : "none",
              }}
              role="listitem"
            >
              {/* Icon */}
              <div
                className="mt-0.5 p-1.5 rounded-lg flex-shrink-0"
                style={{
                  background: `${event.color}15`,
                  border: `1px solid ${event.color}25`,
                }}
                aria-hidden="true"
              >
                <Icon className="w-3 h-3" style={{ color: event.color }} />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p
                  className="text-[11px] font-semibold leading-tight truncate"
                  style={{ color: "oklch(0.85 0.005 250)" }}
                >
                  {event.title}
                </p>
                <p
                  className="text-[10px] leading-relaxed mt-0.5"
                  style={{ color: "oklch(0.45 0.01 250)" }}
                >
                  {event.desc}
                </p>
              </div>

              {/* Time */}
              <span
                className="text-[9px] font-mono flex-shrink-0 mt-0.5"
                style={{ color: "oklch(0.35 0.01 250)" }}
              >
                {event.time}
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
