"use client"

import { Flag, Scale, CheckCircle } from "lucide-react"

export function SiyasiHukukiStatu() {
  return (
    <section className="px-4">
      {/* Section heading */}
      <div className="flex items-center gap-2 mb-3">
        <div
          className="w-0.5 h-4 rounded-full"
          style={{ background: "oklch(0.72 0.18 195)" }}
          aria-hidden="true"
        />
        <h2
          className="text-[11px] font-bold tracking-widest uppercase"
          style={{ color: "oklch(0.55 0.01 250)" }}
        >
          Siyasi &amp; Hukuki Statü
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {/* Siyasi Parti */}
        <div
          className="rounded-xl p-3 flex flex-col gap-2"
          style={{
            background: "oklch(0.13 0.015 250)",
            border: "1px solid oklch(1 0 0 / 10%)",
          }}
        >
          <div className="flex items-center gap-1.5">
            <Flag
              className="w-3.5 h-3.5 flex-shrink-0"
              style={{ color: "oklch(0.65 0.2 290)" }}
              aria-hidden="true"
            />
            <span
              className="text-[9px] font-mono uppercase tracking-widest"
              style={{ color: "oklch(0.42 0.01 250)" }}
            >
              Siyasi Parti
            </span>
          </div>
          <div>
            <p
              className="text-[11px] font-bold leading-tight text-pretty"
              style={{ color: "oklch(0.88 0.005 250)" }}
            >
              Liberteryen Bireyci Parti
            </p>
            <span
              className="inline-block mt-1 text-[9px] font-bold tracking-wider px-1.5 py-0.5 rounded-sm"
              style={{
                background: "oklch(0.65 0.2 290 / 15%)",
                border: "1px solid oklch(0.65 0.2 290 / 35%)",
                color: "oklch(0.65 0.2 290)",
              }}
            >
              LBP
            </span>
          </div>
          <div
            className="pt-2"
            style={{ borderTop: "1px solid oklch(1 0 0 / 6%)" }}
          >
            <span
              className="text-[9px] font-mono uppercase tracking-wider"
              style={{ color: "oklch(0.42 0.01 250)" }}
            >
              Pozisyon
            </span>
            <p
              className="text-[11px] font-bold mt-0.5"
              style={{ color: "oklch(0.78 0.16 80)" }}
            >
              Genel Başkan
            </p>
          </div>
        </div>

        {/* Adli Sicil */}
        <div
          className="rounded-xl p-3 flex flex-col gap-2"
          style={{
            background: "oklch(0.13 0.015 250)",
            border: "1px solid oklch(0.72 0.18 195 / 20%)",
            boxShadow: "0 0 16px oklch(0.72 0.18 195 / 6%)",
          }}
        >
          <div className="flex items-center gap-1.5">
            <Scale
              className="w-3.5 h-3.5 flex-shrink-0"
              style={{ color: "oklch(0.72 0.18 195)" }}
              aria-hidden="true"
            />
            <span
              className="text-[9px] font-mono uppercase tracking-widest"
              style={{ color: "oklch(0.42 0.01 250)" }}
            >
              Adli Sicil
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <CheckCircle
              className="w-3.5 h-3.5 flex-shrink-0"
              style={{ color: "oklch(0.72 0.2 145)" }}
              aria-hidden="true"
            />
            <span
              className="text-[11px] font-bold"
              style={{ color: "oklch(0.72 0.2 145)" }}
            >
              TEMİZ
            </span>
          </div>

          <div
            className="pt-2"
            style={{ borderTop: "1px solid oklch(1 0 0 / 6%)" }}
          >
            <span
              className="text-[9px] font-mono uppercase tracking-wider"
              style={{ color: "oklch(0.42 0.01 250)" }}
            >
              Dokunulmazlık
            </span>
            <p
              className="text-[12px] font-black mt-0.5 tracking-wider"
              style={{
                color: "oklch(0.72 0.18 195)",
                textShadow: "0 0 10px oklch(0.72 0.18 195 / 70%)",
              }}
            >
              DOKUNULMAZ
            </p>
            <p
              className="text-[8px] font-mono mt-1 leading-tight text-pretty"
              style={{ color: "oklch(0.38 0.01 250)" }}
            >
              Diplomatik bağışıklık aktif
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
