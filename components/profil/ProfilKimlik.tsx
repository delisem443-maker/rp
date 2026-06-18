"use client"

import { Pencil, Shield, Star } from "lucide-react"

export function ProfilKimlik() {
  return (
    <section className="px-4">
      {/* Identity card */}
      <div
        className="rounded-xl p-4"
        style={{
          background: "oklch(0.13 0.015 250)",
          border: "1px solid oklch(1 0 0 / 10%)",
          boxShadow: "0 0 30px oklch(0.72 0.18 195 / 5%)",
        }}
      >
        <div className="flex items-start gap-4">
          {/* Avatar with edit badge */}
          <div className="relative flex-shrink-0">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-xl font-bold"
              style={{
                background: "oklch(0.16 0.02 250)",
                border: "2px solid oklch(0.72 0.18 195 / 50%)",
                boxShadow:
                  "0 0 20px oklch(0.72 0.18 195 / 15%), inset 0 0 20px oklch(0.72 0.18 195 / 5%)",
                color: "oklch(0.72 0.18 195)",
              }}
              aria-label="Profil fotoğrafı"
            >
              EÇ
            </div>
            {/* Edit badge */}
            <button
              className="absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-150 active:scale-95"
              style={{
                background: "oklch(0.72 0.18 195)",
                boxShadow: "0 0 8px oklch(0.72 0.18 195 / 60%)",
              }}
              aria-label="Profil fotoğrafını değiştir"
            >
              <Pencil
                className="w-3 h-3"
                style={{ color: "oklch(0.09 0.01 250)" }}
                aria-hidden="true"
              />
            </button>
            {/* Online dot */}
            <span
              className="absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full border-2"
              style={{
                background: "oklch(0.72 0.2 145)",
                borderColor: "oklch(0.09 0.01 250)",
              }}
              aria-hidden="true"
            />
          </div>

          {/* Identity details */}
          <div className="flex flex-col gap-2 flex-1 min-w-0">
            {/* Name */}
            <div>
              <h2
                className="text-lg font-bold tracking-tight leading-tight text-balance"
                style={{ color: "oklch(0.94 0.005 250)" }}
              >
                Ercüment Çözer
              </h2>
              {/* Title badge */}
              <div
                className="inline-flex items-center gap-1.5 mt-1 px-2.5 py-0.5 rounded-sm"
                style={{
                  background: "oklch(0.78 0.16 80 / 12%)",
                  border: "1px solid oklch(0.78 0.16 80 / 40%)",
                }}
              >
                <Shield
                  className="w-3 h-3 flex-shrink-0"
                  style={{ color: "oklch(0.78 0.16 80)" }}
                  aria-hidden="true"
                />
                <span
                  className="text-[10px] font-bold tracking-widest uppercase"
                  style={{ color: "oklch(0.78 0.16 80)" }}
                >
                  Devlet Başkanı
                </span>
              </div>
            </div>

            {/* Wealth row */}
            <div
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md w-fit"
              style={{
                background: "oklch(0.72 0.2 145 / 10%)",
                border: "1px solid oklch(0.72 0.2 145 / 25%)",
              }}
            >
              <span
                className="text-[9px] font-mono uppercase tracking-wider"
                style={{ color: "oklch(0.48 0.01 250)" }}
              >
                Kişisel Servet:
              </span>
              <span
                className="text-sm font-bold font-mono"
                style={{
                  color: "oklch(0.72 0.2 145)",
                  textShadow: "0 0 12px oklch(0.72 0.2 145 / 50%)",
                }}
              >
                $320.450
              </span>
            </div>

            {/* Nationality */}
            <div className="flex items-center gap-1.5">
              <span
                className="text-[10px] font-mono"
                style={{ color: "oklch(0.42 0.01 250)" }}
              >
                Uyruk:
              </span>
              <span
                className="text-[10px] font-semibold"
                style={{ color: "oklch(0.7 0.01 250)" }}
              >
                {"Türkiye 🇹🇷"}
              </span>
            </div>
          </div>
        </div>

        {/* Prestige bar */}
        <div
          className="mt-4 pt-3"
          style={{ borderTop: "1px solid oklch(1 0 0 / 6%)" }}
        >
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-1.5">
              <Star
                className="w-3 h-3"
                style={{ color: "oklch(0.78 0.16 80)" }}
                aria-hidden="true"
              />
              <span
                className="text-[9px] font-mono uppercase tracking-widest"
                style={{ color: "oklch(0.48 0.01 250)" }}
              >
                Prestij Puanı
              </span>
            </div>
            <span
              className="text-[10px] font-bold font-mono"
              style={{ color: "oklch(0.78 0.16 80)" }}
            >
              847 / 1000
            </span>
          </div>
          <div
            className="w-full h-1.5 rounded-full overflow-hidden"
            style={{ background: "oklch(0.17 0.015 250)" }}
            role="progressbar"
            aria-valuenow={84.7}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Prestij seviyesi"
          >
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: "84.7%",
                background: "oklch(0.78 0.16 80)",
                boxShadow: "0 0 6px oklch(0.78 0.16 80 / 60%)",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
