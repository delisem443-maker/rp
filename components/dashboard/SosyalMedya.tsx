"use client"

import { MessageSquare } from "lucide-react"

type Tweet = {
  id: number
  handle: string
  initials: string
  avatarColor: string
  roleTag: string
  roleTagColor: string
  text: string
  time: string
}

const tweets: Tweet[] = [
  {
    id: 1,
    handle: "Mehmet Metin Keçi",
    initials: "MK",
    avatarColor: "oklch(0.62 0.22 27)",
    roleTag: "Sendikacı",
    roleTagColor: "oklch(0.68 0.19 50)",
    text: "Yeni vergi paketini desteklemiyoruz, fabrikaları kapatabiliriz. #VergiyeHayır",
    time: "3dk",
  },
  {
    id: 2,
    handle: "Hakkı Çevik",
    initials: "HÇ",
    avatarColor: "oklch(0.72 0.18 195)",
    roleTag: "General",
    roleTagColor: "oklch(0.72 0.18 195)",
    text: "Sınır güvenliği en üst safhada, emirleri bekliyoruz.",
    time: "7dk",
  },
  {
    id: 3,
    handle: "Ercüment Çözer",
    initials: "EÇ",
    avatarColor: "oklch(0.78 0.16 80)",
    roleTag: "Devlet Başkanı",
    roleTagColor: "oklch(0.78 0.16 80)",
    text: "Türkiye her türlü tehdide karşı hazırdır. Ülkemizin çıkarları her şeyin üzerindedir.",
    time: "15dk",
  },
]

export function SosyalMedya() {
  return (
    <section className="px-4" aria-label="Sosyal Medya">
      {/* Section header */}
      <div className="flex items-center gap-2 mb-2.5">
        <span
          className="w-0.5 h-4 rounded-full"
          style={{ background: "oklch(0.65 0.2 290)" }}
          aria-hidden="true"
        />
        <MessageSquare
          className="w-3 h-3"
          style={{ color: "oklch(0.65 0.2 290)" }}
          aria-hidden="true"
        />
        <span
          className="text-[11px] font-semibold tracking-widest uppercase"
          style={{ color: "oklch(0.52 0.01 250)" }}
        >
          Sosyal Medya
        </span>
        {/* Live pill */}
        <div
          className="ml-auto flex items-center gap-1 px-1.5 py-0.5 rounded-full"
          style={{
            background: "oklch(0.62 0.22 27 / 12%)",
            border: "1px solid oklch(0.62 0.22 27 / 30%)",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ background: "oklch(0.62 0.22 27)" }}
            aria-hidden="true"
          />
          <span
            className="text-[9px] font-bold tracking-widest uppercase"
            style={{ color: "oklch(0.62 0.22 27)" }}
          >
            Canlı
          </span>
        </div>
      </div>

      {/* Tweet feed */}
      <div
        className="rounded-xl overflow-hidden"
        style={{
          background: "oklch(0.13 0.015 250)",
          border: "1px solid oklch(1 0 0 / 8%)",
        }}
      >
        {tweets.map((tweet, i) => (
          <TweetRow
            key={tweet.id}
            {...tweet}
            isLast={i === tweets.length - 1}
          />
        ))}
      </div>
    </section>
  )
}

function TweetRow({
  handle,
  initials,
  avatarColor,
  roleTag,
  roleTagColor,
  text,
  time,
  isLast,
}: Tweet & { isLast: boolean }) {
  return (
    <div
      className="flex gap-3 px-3 py-3"
      style={{
        borderBottom: isLast ? "none" : "1px solid oklch(1 0 0 / 6%)",
      }}
    >
      {/* Avatar */}
      <div
        className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold"
        style={{
          background: `${avatarColor}20`,
          border: `1px solid ${avatarColor}40`,
          color: avatarColor,
        }}
        aria-hidden="true"
      >
        {initials}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
          <span
            className="text-[11px] font-bold"
            style={{ color: "oklch(0.88 0.005 250)" }}
          >
            {handle}
          </span>
          <span
            className="text-[9px] px-1.5 py-0.5 rounded font-semibold tracking-wide"
            style={{
              background: `${roleTagColor}15`,
              color: roleTagColor,
              border: `1px solid ${roleTagColor}30`,
            }}
          >
            {roleTag}
          </span>
          <span
            className="ml-auto text-[9px] font-mono"
            style={{ color: "oklch(0.35 0.01 250)" }}
          >
            {time}
          </span>
        </div>
        <p
          className="text-[11px] leading-relaxed"
          style={{ color: "oklch(0.65 0.008 250)" }}
        >
          {text}
        </p>
      </div>
    </div>
  )
}
