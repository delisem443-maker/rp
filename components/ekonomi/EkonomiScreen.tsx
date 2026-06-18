"use client"

import { EkonomiHeader } from "./EkonomiHeader"
import { EkonomiCharts } from "./EkonomiCharts"
import { MerkezBankasi } from "./MerkezBankasi"
import { MaliyePolitikasi } from "./MaliyePolitikasi"

export function EkonomiScreen() {
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <EkonomiHeader />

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
          Ekonomi
        </h1>
        <p
          className="text-[10px] font-mono mt-0.5 leading-relaxed text-pretty"
          style={{ color: "oklch(0.38 0.01 250)" }}
        >
          Ülke finansal dengelerini ve halkın refahını yönetin.
        </p>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden pb-2">
        <EkonomiCharts />
        <div className="h-4" />
        <MerkezBankasi />
        <div className="h-4" />
        <MaliyePolitikasi />
        <div className="h-4" />
      </div>
    </div>
  )
}
