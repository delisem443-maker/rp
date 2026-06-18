"use client"

import { Users, Anchor, Sword } from "lucide-react"

interface Officer {
  id: string
  initials: string
  name: string
  role: string
  branch: string
  branchColor: string
  unitCount: number
  BranchIcon: React.ElementType
  accentColor: string
}

function ShieldStar({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2L3 6v6c0 5.25 3.75 10.15 9 11.25C17.25 22.15 21 17.25 21 12V6L12 2z" />
      <polygon points="12,8 13.5,11 17,11 14.5,13 15.5,16 12,14 8.5,16 9.5,13 7,11 10.5,11" />
    </svg>
  )
}

const officers: Officer[] = [
  {
    id: "orgeneral",
    initials: "KK",
    name: "Orgeneral Kaan Karahanlı",
    role: "Genelkurmay Başkanı",
    branch: "Genelkurmay",
    branchColor: "oklch(0.78 0.16 80)",
    unitCount: 120,
    BranchIcon: ShieldStar,
    accentColor: "oklch(0.78 0.16 80)",
  },
  {
    id: "amiral",
    initials: "BD",
    name: "Amiral Bahriye Reis Denizcioğlu",
    role: "Deniz Kuvvetleri Komutanlığı",
    branch: "Deniz Kuvvetleri",
    branchColor: "oklch(0.62 0.16 230)",
    unitCount: 30,
    BranchIcon: Anchor,
    accentColor: "oklch(0.62 0.16 230)",
  },
  {
    id: "tumgeneral",
    initials: "FY",
    name: "Tümgeneral Faruk Yakamoz",
    role: "Kara Kuvvetleri Komutanlığı",
    branch: "Kara Kuvvetleri",
    branchColor: "oklch(0.62 0.18 145)",
    unitCount: 35,
    BranchIcon: Sword,
    accentColor: "oklch(0.62 0.18 145)",
  },
  {
    id: "albay",
    initials: "PB",
    name: "Albay Polat Biroğlu",
    role: "Kara Kuvvetleri Komutanlığı",
    branch: "Kara Kuvvetleri",
    branchColor: "oklch(0.62 0.18 145)",
    unitCount: 7,
    BranchIcon: Sword,
    accentColor: "oklch(0.62 0.18 145)",
  },
  {
    id: "korgeneral",
    initials: "AO",
    name: "Korgeneral Ali Nihat Özdemir",
    role: "Hava Kuvvetleri Komutanlığı",
    branch: "Hava Kuvvetleri",
    branchColor: "oklch(0.72 0.18 195)",
    unitCount: 23,
    BranchIcon: Users,
    accentColor: "oklch(0.72 0.18 195)",
  },
]

export function SubayKadrosu() {
  return (
    <div className="px-4">
      {/* Section heading */}
      <div className="flex items-center gap-2 mb-3">
        <span
          className="w-1 h-4 rounded-full flex-shrink-0"
          style={{ background: "oklch(0.72 0.18 195)" }}
          aria-hidden="true"
        />
        <h2
          className="text-xs font-bold tracking-widest uppercase"
          style={{ color: "oklch(0.72 0.18 195)" }}
        >
          Subay Kadrosu (Oyuncu Komutanlar)
        </h2>
      </div>

      <div className="flex flex-col gap-2.5">
        {officers.map((o) => {
          const BranchIcon = o.BranchIcon
          return (
            <div
              key={o.id}
              className="rounded-lg px-4 py-3 flex items-center gap-3"
              style={{
                background: "oklch(0.13 0.015 250)",
                border: `1px solid ${o.accentColor}30`,
              }}
            >
              {/* Avatar */}
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-black flex-shrink-0"
                style={{
                  background: `${o.accentColor}18`,
                  border: `2px solid ${o.accentColor}55`,
                  color: o.accentColor,
                }}
                aria-label={`${o.name} profil fotoğrafı`}
              >
                {o.initials}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p
                  className="text-[11px] font-bold leading-tight truncate"
                  style={{ color: "oklch(0.90 0.005 250)" }}
                >
                  {o.name}
                </p>

                {/* Branch badge */}
                <div className="flex items-center gap-1 mt-0.5">
                  <BranchIcon
                    className="w-2.5 h-2.5 flex-shrink-0"
                    style={{ color: o.branchColor }}
                    aria-hidden="true"
                  />
                  <span
                    className="text-[9px] font-mono truncate"
                    style={{ color: o.branchColor }}
                  >
                    {o.role}
                  </span>
                </div>

                {/* Unit count */}
                <div
                  className="inline-flex items-center gap-1.5 mt-1.5 px-2 py-0.5 rounded-sm"
                  style={{
                    background: `${o.accentColor}12`,
                    border: `1px solid ${o.accentColor}30`,
                  }}
                >
                  <Users
                    className="w-2.5 h-2.5 flex-shrink-0"
                    style={{ color: o.accentColor }}
                    aria-hidden="true"
                  />
                  <span
                    className="text-[9px] font-mono font-semibold"
                    style={{ color: o.accentColor }}
                  >
                    Emrindeki Birlik:{" "}
                    <span className="font-black">{o.unitCount} Kullanıcı</span>{" "}
                    <span style={{ color: "oklch(0.72 0.2 145)" }}>(Aktif)</span>
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
