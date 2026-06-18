"use client"

import { OrduHeader } from "./OrduHeader"
import { AktifOperasyon } from "./AktifOperasyon"
import { BirlikMemnuniyeti } from "./BirlikMemnuniyeti"
import { KislaEnvanter } from "./KislaEnvanter"
import { SubayKadrosu } from "./SubayKadrosu"

export function OrduScreen() {
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <OrduHeader />

      {/* Divider */}
      <div
        className="mx-4 mb-3"
        style={{ height: "1px", background: "oklch(1 0 0 / 6%)" }}
        aria-hidden="true"
      />

      {/* Page title */}
      <div className="px-4 mb-4">
        <h1
          className="text-lg font-bold tracking-tight text-balance"
          style={{ color: "oklch(0.92 0.005 250)" }}
        >
          Ordu &amp; Savunma
        </h1>
        <p
          className="text-[10px] font-mono mt-0.5 leading-relaxed text-pretty"
          style={{ color: "oklch(0.38 0.01 250)" }}
        >
          Silahlı kuvvetleri yönetin, moral dengelerini koruyun ve savunma emirlerini verin.
        </p>
      </div>

      {/* Scrollable content */}
      <div
        className="flex-1 overflow-y-auto overflow-x-hidden pb-2"
        style={{ scrollbarWidth: "none" } as React.CSSProperties}
      >
        <AktifOperasyon />
        <div className="h-4" />
        <BirlikMemnuniyeti />
        <div className="h-4" />
        <KislaEnvanter />
        <div className="h-4" />
        <SubayKadrosu />
        <div className="h-6" />
      </div>
    </div>
  )
}
