"use client"

import { Plane, CheckCircle, Clock, ShieldCheck, ChevronRight } from "lucide-react"

const activeVisas = [
  {
    id: "v1",
    name: "Özel Uluslararası Diplomat Vizesi",
    issuer: "Birleşmiş Milletler",
    issued: "14.02.2026",
    expiry: "14.02.2028",
    status: "Aktif",
  },
]

const pendingVisas = [
  {
    id: "p1",
    name: "Çin Halk Cumhuriyeti İş Vizesi",
    issuer: "Pekin Büyükelçiliği",
    submitted: "10.06.2026",
    status: "İncelemede",
  },
]

export function SeyahatVize() {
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
          Seyahat &amp; Vize İşlemleri
        </h2>
      </div>

      {/* Primary action button */}
      <button
        className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl mb-4 transition-all duration-150 active:scale-[0.98]"
        style={{
          background: "oklch(0.72 0.18 195 / 12%)",
          border: "1px solid oklch(0.72 0.18 195 / 40%)",
          boxShadow: "0 0 20px oklch(0.72 0.18 195 / 10%)",
        }}
        aria-label="Vize başvurusu yap"
      >
        <Plane
          className="w-4 h-4"
          style={{ color: "oklch(0.72 0.18 195)" }}
          aria-hidden="true"
        />
        <span
          className="text-xs font-black tracking-[0.15em] uppercase"
          style={{ color: "oklch(0.72 0.18 195)" }}
        >
          Vize Başvurusu Yap
        </span>
      </button>

      {/* Active visas */}
      <div className="mb-3">
        <div className="flex items-center gap-2 mb-2">
          <ShieldCheck
            className="w-3.5 h-3.5"
            style={{ color: "oklch(0.72 0.2 145)" }}
            aria-hidden="true"
          />
          <span
            className="text-[9px] font-mono uppercase tracking-widest"
            style={{ color: "oklch(0.42 0.01 250)" }}
          >
            Aktif Vizeler
          </span>
        </div>

        {activeVisas.map((visa) => (
          <button
            key={visa.id}
            className="w-full text-left rounded-xl p-3 flex items-center gap-3 transition-all duration-150 active:scale-[0.98] mb-2"
            style={{
              background: "oklch(0.13 0.015 250)",
              border: "1px solid oklch(0.72 0.2 145 / 25%)",
            }}
            aria-label={`${visa.name} vizesi detayları`}
          >
            {/* Status icon */}
            <div
              className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center"
              style={{
                background: "oklch(0.72 0.2 145 / 12%)",
                border: "1px solid oklch(0.72 0.2 145 / 25%)",
              }}
            >
              <CheckCircle
                className="w-4 h-4"
                style={{ color: "oklch(0.72 0.2 145)" }}
                aria-hidden="true"
              />
            </div>

            {/* Details */}
            <div className="flex-1 min-w-0">
              <p
                className="text-[11px] font-semibold leading-tight text-balance"
                style={{ color: "oklch(0.88 0.005 250)" }}
              >
                {visa.name}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span
                  className="text-[8px] font-mono"
                  style={{ color: "oklch(0.4 0.01 250)" }}
                >
                  {visa.issuer}
                </span>
                <span
                  className="text-[8px] font-mono"
                  style={{ color: "oklch(0.32 0.01 250)" }}
                >
                  Exp: {visa.expiry}
                </span>
              </div>
            </div>

            {/* Active badge */}
            <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
              <span
                className="text-[8px] font-bold tracking-wider px-1.5 py-0.5 rounded-sm"
                style={{
                  background: "oklch(0.72 0.2 145 / 15%)",
                  border: "1px solid oklch(0.72 0.2 145 / 35%)",
                  color: "oklch(0.72 0.2 145)",
                }}
              >
                {visa.status}
              </span>
              <ChevronRight
                className="w-3 h-3"
                style={{ color: "oklch(0.35 0.01 250)" }}
                aria-hidden="true"
              />
            </div>
          </button>
        ))}
      </div>

      {/* Pending visas */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Clock
            className="w-3.5 h-3.5"
            style={{ color: "oklch(0.68 0.19 50)" }}
            aria-hidden="true"
          />
          <span
            className="text-[9px] font-mono uppercase tracking-widest"
            style={{ color: "oklch(0.42 0.01 250)" }}
          >
            Bekleyen Başvurular
          </span>
        </div>

        {pendingVisas.map((visa) => (
          <div
            key={visa.id}
            className="w-full rounded-xl p-3 flex items-center gap-3 mb-2"
            style={{
              background: "oklch(0.13 0.015 250)",
              border: "1px solid oklch(0.68 0.19 50 / 20%)",
            }}
          >
            <div
              className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center"
              style={{
                background: "oklch(0.68 0.19 50 / 10%)",
                border: "1px solid oklch(0.68 0.19 50 / 25%)",
              }}
            >
              <Clock
                className="w-4 h-4"
                style={{ color: "oklch(0.68 0.19 50)" }}
                aria-hidden="true"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p
                className="text-[11px] font-semibold leading-tight text-balance"
                style={{ color: "oklch(0.7 0.01 250)" }}
              >
                {visa.name}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span
                  className="text-[8px] font-mono"
                  style={{ color: "oklch(0.4 0.01 250)" }}
                >
                  {visa.issuer}
                </span>
                <span
                  className="text-[8px] font-mono"
                  style={{ color: "oklch(0.32 0.01 250)" }}
                >
                  Gönderildi: {visa.submitted}
                </span>
              </div>
            </div>
            <span
              className="text-[8px] font-bold tracking-wider px-1.5 py-0.5 rounded-sm flex-shrink-0"
              style={{
                background: "oklch(0.68 0.19 50 / 12%)",
                border: "1px solid oklch(0.68 0.19 50 / 30%)",
                color: "oklch(0.68 0.19 50)",
              }}
            >
              {visa.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
