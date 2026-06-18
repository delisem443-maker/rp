"use client"

export function AktifOperasyon() {
  return (
    <div className="px-4">
      <div
        className="relative rounded-lg overflow-hidden px-4 py-3"
        style={{
          border: "1px solid oklch(0.55 0.2 27 / 60%)",
          background: "oklch(0.55 0.2 27 / 6%)",
        }}
      >
        {/* Pulsing background layer */}
        <div
          className="absolute inset-0 rounded-lg animate-pulse"
          style={{ background: "oklch(0.55 0.2 27 / 4%)" }}
          aria-hidden="true"
        />

        {/* Hazard corner tag */}
        <div
          className="absolute top-0 right-0 px-2 py-0.5 rounded-bl-md text-[8px] font-mono font-bold tracking-widest uppercase"
          style={{
            background: "oklch(0.55 0.2 27 / 20%)",
            color: "oklch(0.62 0.22 27)",
          }}
        >
          CANLI
        </div>

        {/* Top row: heading + glowing dot */}
        <div className="relative flex items-center gap-2 mb-2">
          <span
            className="w-2 h-2 rounded-full animate-pulse flex-shrink-0"
            style={{
              background: "oklch(0.62 0.22 27)",
              boxShadow: "0 0 6px oklch(0.62 0.22 27)",
            }}
            aria-hidden="true"
          />
          <span
            className="text-[9px] font-mono font-bold tracking-[0.18em] uppercase"
            style={{ color: "oklch(0.62 0.22 27 / 80%)" }}
          >
            Aktif Operasyon Durumu
          </span>
        </div>

        {/* Main status text */}
        <p
          className="relative text-lg font-black tracking-tight leading-tight mb-1"
          style={{
            color: "oklch(0.70 0.22 27)",
            textShadow: "0 0 18px oklch(0.62 0.22 27 / 40%)",
          }}
        >
          {"Durum: Barış Zamanı..."}
        </p>

        {/* Separator */}
        <div
          className="relative mb-2"
          style={{ height: "1px", background: "oklch(0.55 0.2 27 / 25%)" }}
          aria-hidden="true"
        />

        {/* Micro note */}
        <p
          className="relative text-[9px] font-mono leading-relaxed text-pretty"
          style={{ color: "oklch(0.42 0.01 250)" }}
        >
          Savaş ilan edildiğinde bu panel yeşil renge döner ve cephe adı belirir.
        </p>
      </div>
    </div>
  )
}
