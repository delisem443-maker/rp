"use client"

import { useState } from "react"
import { PageHeader } from "@/components/shared/PageHeader"
import { DashboardHeader } from "@/components/dashboard/DashboardHeader"
import { InfamySection } from "@/components/dashboard/InfamySection"
import { MacroCards } from "@/components/dashboard/MacroCards"
import { GundemSection } from "@/components/dashboard/GundemSection"
import { SosyalMedya } from "@/components/dashboard/SosyalMedya"
import { GlobalChat } from "@/components/dashboard/GlobalChat"
import { PazarScreen } from "@/components/pazar/PazarScreen"
import { EkonomiScreen } from "@/components/ekonomi/EkonomiScreen"
import { OrduScreen } from "@/components/ordu/OrduScreen"
import { ProfilScreen } from "@/components/profil/ProfilScreen"
import { BottomNav, type NavItemId } from "@/components/dashboard/BottomNav"

export default function Home() {
  const [activeNav, setActiveNav] = useState<NavItemId>("home")

  return (
    /* Outer centering wrapper */
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: "oklch(0.07 0.008 250)" }}
    >
      {/* Mobile frame */}
      <main
        className="relative w-full max-w-md h-screen flex flex-col overflow-hidden"
        style={{ background: "oklch(0.09 0.01 250)" }}
      >
        {/* Subtle scanline overlay */}
        <div
          className="pointer-events-none absolute inset-0 z-10 opacity-[0.02]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 2px, oklch(1 0 0) 2px, oklch(1 0 0) 3px)",
          }}
          aria-hidden="true"
        />

        {/* Cyan glow corner accent */}
        <div
          className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full z-0 opacity-[0.08]"
          style={{ background: "oklch(0.72 0.18 195)", filter: "blur(48px)" }}
          aria-hidden="true"
        />

        {/* ─── HOME SCREEN ─── */}
        {activeNav === "home" && (
          <div className="flex-1 overflow-y-auto overflow-x-hidden pb-28 z-20">
            <DashboardHeader />

            <div
              className="mx-4 mb-4"
              style={{ height: "1px", background: "oklch(1 0 0 / 6%)" }}
              aria-hidden="true"
            />

            {/* System ID bar */}
            <div className="px-4 mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ background: "oklch(0.72 0.2 145)" }}
                  aria-hidden="true"
                />
                <span
                  className="text-[9px] font-mono tracking-widest uppercase"
                  style={{ color: "oklch(0.35 0.01 250)" }}
                >
                  SİSTEM DURUMU: NORMAL
                </span>
              </div>
              <span
                className="text-[9px] font-mono"
                style={{ color: "oklch(0.3 0.01 250)" }}
              >
                TÜRKİYE / TER-001
              </span>
            </div>

            <InfamySection />
            <div className="h-4" />
            <MacroCards />
            <div className="h-4" />
            <GundemSection />
            <div className="h-4" />
            <SosyalMedya />
            <div className="h-4" />
            <GlobalChat />
            <div className="h-2" />
          </div>
        )}

        {/* ─── PAZAR SCREEN ─── */}
        {activeNav === "market" && (
          <div className="flex flex-col flex-1 overflow-hidden z-20 pb-28">
            <PageHeader />
            <div
              className="mx-4 mb-2"
              style={{ height: "1px", background: "oklch(1 0 0 / 6%)" }}
              aria-hidden="true"
            />
            <PazarScreen />
          </div>
        )}

        {/* ─── EKONOMİ SCREEN ─── */}
        {activeNav === "economy" && (
          <div className="flex flex-col flex-1 overflow-hidden z-20 pb-28">
            <EkonomiScreen />
          </div>
        )}

        {/* ─── ORDU SCREEN ─── */}
        {activeNav === "military" && (
          <div className="flex flex-col flex-1 overflow-hidden z-20 pb-28">
            <OrduScreen />
          </div>
        )}

        {/* ─── PROFİL SCREEN ─── */}
        {activeNav === "profile" && (
          <div className="flex flex-col flex-1 overflow-hidden z-20 pb-28">
            <ProfilScreen />
          </div>
        )}

        {/* ─── PLACEHOLDER SCREENS ─── */}
        {activeNav !== "home" && activeNav !== "market" && activeNav !== "economy" && activeNav !== "military" && activeNav !== "profile" && (
          <div className="flex-1 flex items-center justify-center z-20 pb-28">
            <p
              className="text-sm font-mono"
              style={{ color: "oklch(0.3 0.01 250)" }}
            >
              Yakında
            </p>
          </div>
        )}

        {/* Bottom Navigation */}
        <BottomNav active={activeNav} onChange={setActiveNav} />
      </main>
    </div>
  )
}
