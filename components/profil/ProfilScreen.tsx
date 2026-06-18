"use client"

import { PageHeader } from "@/components/shared/PageHeader"
import { ProfilKimlik } from "./ProfilKimlik"
import { SiyasiHukukiStatu } from "./SiyasiHukukiStatu"
import { DunyaHaritasi } from "./DunyaHaritasi"
import { SeyahatVize } from "./SeyahatVize"

export function ProfilScreen() {
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <PageHeader />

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
          Profil &amp; Dosya
        </h1>
        <p
          className="text-[10px] font-mono mt-0.5 leading-relaxed text-pretty"
          style={{ color: "oklch(0.38 0.01 250)" }}
        >
          Kimliğiniz, siyasi statünüz ve uluslararası hareketliliğinizi yönetin.
        </p>
      </div>

      {/* Scrollable sections */}
      <div
        className="flex-1 overflow-y-auto overflow-x-hidden pb-2"
        style={{ scrollbarWidth: "none" } as React.CSSProperties}
      >
        <ProfilKimlik />
        <div className="h-4" />
        <SiyasiHukukiStatu />
        <div className="h-4" />
        <DunyaHaritasi />
        <div className="h-4" />
        <SeyahatVize />
        <div className="h-6" />
      </div>
    </div>
  )
}
