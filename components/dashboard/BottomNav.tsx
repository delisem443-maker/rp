"use client"

import {
  Home,
  TrendingUp,
  Landmark,
  Vote,
  Globe,
  Building2,
  Sword,
  UserCircle,
} from "lucide-react"

export type NavItemId =
  | "home"
  | "market"
  | "economy"
  | "military"
  | "politics"
  | "diplomacy"
  | "bureau"
  | "profile"

const navItems: { id: NavItemId; icon: React.ElementType; label: string }[] = [
  { id: "home",      icon: Home,        label: "Ana Sayfa" },
  { id: "market",    icon: TrendingUp,  label: "Pazar" },
  { id: "economy",   icon: Landmark,    label: "Ekonomi" },
  { id: "military",  icon: Sword,       label: "Ordu" },
  { id: "politics",  icon: Vote,        label: "Siyaset" },
  { id: "diplomacy", icon: Globe,       label: "Diplomasi" },
  { id: "bureau",    icon: Building2,   label: "Bürokrasi" },
  { id: "profile",   icon: UserCircle,  label: "Profil" },
]

interface BottomNavProps {
  active: NavItemId
  onChange: (id: NavItemId) => void
}

export function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <nav
      className="absolute bottom-0 left-0 right-0 z-50"
      aria-label="Ana navigasyon"
      style={{
        background: "oklch(0.11 0.012 250 / 96%)",
        borderTop: "1px solid oklch(1 0 0 / 10%)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
      }}
    >
      {/* Scrollable nav items */}
      <div
        className="flex items-end overflow-x-auto py-2 px-1"
        style={{ scrollbarWidth: "none" }}
        role="list"
      >
        {navItems.map((item) => {
          const isActive = active === item.id
          const Icon = item.icon

          /* Military tab gets a special red/orange tint when active */
          const isMilitary = item.id === "military"
          const activeColor = isMilitary
            ? "oklch(0.68 0.19 50)"
            : "oklch(0.72 0.18 195)"
          const activeBg = isMilitary
            ? "oklch(0.68 0.19 50 / 12%)"
            : "oklch(0.72 0.18 195 / 12%)"

          return (
            <button
              key={item.id}
              onClick={() => onChange(item.id)}
              className="flex flex-col items-center gap-1 flex-shrink-0 px-2 py-1 min-w-[52px] rounded-xl transition-all duration-150 active:scale-95"
              style={{
                background: isActive ? activeBg : "transparent",
              }}
              role="listitem"
              aria-current={isActive ? "page" : undefined}
              aria-label={item.label}
            >
              {/* Icon */}
              <div className="relative">
                <Icon
                  className="w-5 h-5 transition-all duration-150"
                  style={{
                    color: isActive ? activeColor : "oklch(0.4 0.01 250)",
                    filter: isActive
                      ? `drop-shadow(0 0 4px ${activeColor}70)`
                      : "none",
                  }}
                  aria-hidden="true"
                />
                {/* Active dot indicator */}
                {isActive && (
                  <span
                    className="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                    style={{ background: activeColor }}
                    aria-hidden="true"
                  />
                )}
              </div>

              {/* Label */}
              <span
                className="text-[8px] font-semibold tracking-wide leading-none whitespace-nowrap"
                style={{
                  color: isActive ? activeColor : "oklch(0.38 0.01 250)",
                }}
              >
                {item.label}
              </span>
            </button>
          )
        })}
      </div>

      {/* iOS-style home indicator */}
      <div className="flex justify-center pb-1.5 pt-0.5">
        <div
          className="w-24 h-1 rounded-full"
          style={{ background: "oklch(1 0 0 / 20%)" }}
          aria-hidden="true"
        />
      </div>
    </nav>
  )
}
