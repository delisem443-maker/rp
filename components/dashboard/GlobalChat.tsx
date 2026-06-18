"use client"

import { useRef, useEffect, useState } from "react"
import { SendHorizonal, Globe } from "lucide-react"

type ChatMessage = {
  id: number
  flag: string
  country: string
  role: string
  roleColor: string
  name: string
  text: string
}

const initialMessages: ChatMessage[] = [
  {
    id: 1,
    flag: "🇹🇷",
    country: "TR",
    role: "Siyasetçi",
    roleColor: "oklch(0.72 0.18 195)",
    name: "Can Papazoğlu",
    text: "Arkadaşlar vize onayları neden bu kadar yavaş?",
  },
  {
    id: 2,
    flag: "🇨🇳",
    country: "CN",
    role: "CEO",
    roleColor: "oklch(0.78 0.16 80)",
    name: "Ming Zedong",
    text: "ucuza demir satıyorum. Dm atın.",
  },
  {
    id: 3,
    flag: "🇷🇺",
    country: "RU",
    role: "Polis",
    roleColor: "oklch(0.62 0.22 27)",
    name: "Vlad Rusoğlu",
    text: "Rüşvet teklif edenleri direkt hapse atıyorum bilginize.",
  },
  {
    id: 4,
    flag: "🇩🇪",
    country: "DE",
    role: "Banker",
    roleColor: "oklch(0.72 0.2 145)",
    name: "Hans Müller",
    text: "Euro güçleniyor, dolar bazlı borçlara dikkat edin.",
  },
  {
    id: 5,
    flag: "🇺🇸",
    country: "US",
    role: "Diplomat",
    roleColor: "oklch(0.65 0.2 290)",
    name: "James Crawford",
    text: "Yaptırım listesi bu hafta güncelleniyor. Hazır olun.",
  },
  {
    id: 6,
    flag: "🇫🇷",
    country: "FR",
    role: "Gazeteci",
    roleColor: "oklch(0.68 0.19 50)",
    name: "Élise Moreau",
    text: "Türkiye'deki operasyon haberi Avrupa'da büyük yankı uyandırdı.",
  },
  {
    id: 7,
    flag: "🇯🇵",
    country: "JP",
    role: "CEO",
    roleColor: "oklch(0.78 0.16 80)",
    name: "Kenji Watanabe",
    text: "Elektronik fabrikası için yer arıyoruz. Tekliflerinizi bekliyoruz.",
  },
  {
    id: 8,
    flag: "🇧🇷",
    country: "BR",
    role: "Siyasetçi",
    roleColor: "oklch(0.72 0.18 195)",
    name: "Carlos Silva",
    text: "BRICS+ toplantısı ne zaman? Haber alamadım.",
  },
  {
    id: 9,
    flag: "🇮🇳",
    country: "IN",
    role: "General",
    roleColor: "oklch(0.62 0.22 27)",
    name: "Raj Patel",
    text: "Savunma işbirliği anlaşmaları beklemede, takipteyim.",
  },
  {
    id: 10,
    flag: "🇸🇦",
    country: "SA",
    role: "Banker",
    roleColor: "oklch(0.72 0.2 145)",
    name: "Ahmed Al-Rashid",
    text: "Petrol fonu yatırımları için görüşmeye açığım.",
  },
  {
    id: 11,
    flag: "🇰🇷",
    country: "KR",
    role: "CEO",
    roleColor: "oklch(0.78 0.16 80)",
    name: "Park Ji-hoon",
    text: "Çip tedarik zinciri krizine çözüm bulan olursa ortaklık yapalım.",
  },
  {
    id: 12,
    flag: "🇮🇹",
    country: "IT",
    role: "Diplomat",
    roleColor: "oklch(0.65 0.2 290)",
    name: "Marco Ferretti",
    text: "Akdeniz geçiş hakları yeniden müzakereye açılacak, kaynaklarım var.",
  },
  {
    id: 13,
    flag: "🇦🇺",
    country: "AU",
    role: "Gazeteci",
    roleColor: "oklch(0.68 0.19 50)",
    name: "Sarah O'Brien",
    text: "Küresel ittifak yeniden şekilleniyor, izlemeye devam.",
  },
  {
    id: 14,
    flag: "🇵🇰",
    country: "PK",
    role: "Siyasetçi",
    roleColor: "oklch(0.72 0.18 195)",
    name: "Zubair Khan",
    text: "Komşularla sınır anlaşmazlıkları tırmandı, dikkat edin.",
  },
  {
    id: 15,
    flag: "🇳🇱",
    country: "NL",
    role: "Banker",
    roleColor: "oklch(0.72 0.2 145)",
    name: "Lars van der Berg",
    text: "Amsterdam borsasında Türk tahviller bugün zirve yaptı.",
  },
  {
    id: 16,
    flag: "🇲🇽",
    country: "MX",
    role: "CEO",
    roleColor: "oklch(0.78 0.16 80)",
    name: "Diego Ramírez",
    text: "Tekstil ihracatında yeni pazar arayışındayız, DM açık.",
  },
  {
    id: 17,
    flag: "🇿🇦",
    country: "ZA",
    role: "General",
    roleColor: "oklch(0.62 0.22 27)",
    name: "Themba Dlamini",
    text: "Afrika güvenlik koridoru oluşturmak için koalisyon arıyoruz.",
  },
  {
    id: 18,
    flag: "🇪🇸",
    country: "ES",
    role: "Gazeteci",
    roleColor: "oklch(0.68 0.19 50)",
    name: "Isabel García",
    text: "Ercüment Çözer'in operasyon açıklaması Madrid'de manşet oldu.",
  },
  {
    id: 19,
    flag: "🇸🇪",
    country: "SE",
    role: "Diplomat",
    roleColor: "oklch(0.65 0.2 290)",
    name: "Erik Lindqvist",
    text: "NATO koordinasyonu sağlanamıyorsa alternatif formül konuşalım.",
  },
  {
    id: 20,
    flag: "🇺🇦",
    country: "UA",
    role: "Siyasetçi",
    roleColor: "oklch(0.72 0.18 195)",
    name: "Olena Kovalenko",
    text: "Silah desteği için kapılar hâlâ açık, acil görüşme talep ediyoruz.",
  },
]

export function GlobalChat() {
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages)
  const scrollRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  function handleSend() {
    const trimmed = input.trim()
    if (!trimmed) return
    setMessages((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        flag: "🇹🇷",
        country: "TR",
        role: "Devlet Başkanı",
        roleColor: "oklch(0.78 0.16 80)",
        name: "Ercüment Çözer",
        text: trimmed,
      },
    ])
    setInput("")
  }

  return (
    <section
      className="px-4 flex flex-col"
      style={{ minHeight: 0 }}
      aria-label="Global Chat"
    >
      {/* Section header */}
      <div className="flex items-center gap-2 mb-2.5">
        <span
          className="w-0.5 h-4 rounded-full"
          style={{ background: "oklch(0.72 0.2 145)" }}
          aria-hidden="true"
        />
        <Globe
          className="w-3 h-3"
          style={{ color: "oklch(0.72 0.2 145)" }}
          aria-hidden="true"
        />
        <span
          className="text-[11px] font-semibold tracking-widest uppercase"
          style={{ color: "oklch(0.52 0.01 250)" }}
        >
          Global Chat
        </span>
        <div
          className="ml-auto flex items-center gap-1 px-1.5 py-0.5 rounded-full"
          style={{
            background: "oklch(0.72 0.2 145 / 10%)",
            border: "1px solid oklch(0.72 0.2 145 / 30%)",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ background: "oklch(0.72 0.2 145)" }}
            aria-hidden="true"
          />
          <span
            className="text-[9px] font-bold tracking-widest uppercase"
            style={{ color: "oklch(0.72 0.2 145)" }}
          >
            {messages.length} mesaj
          </span>
        </div>
      </div>

      {/* Chat container */}
      <div
        className="rounded-xl flex flex-col overflow-hidden"
        style={{
          background: "oklch(0.11 0.012 250)",
          border: "1px solid oklch(1 0 0 / 8%)",
        }}
      >
        {/* Scrollable messages */}
        <div
          ref={scrollRef}
          className="overflow-y-auto flex flex-col gap-0"
          style={{ maxHeight: "180px", scrollbarWidth: "thin" }}
          aria-live="polite"
          aria-label="Chat mesajları"
        >
          {messages.map((msg, i) => (
            <ChatLine
              key={msg.id}
              {...msg}
              isLast={i === messages.length - 1}
            />
          ))}
        </div>

        {/* Divider */}
        <div
          className="mx-0"
          style={{ height: "1px", background: "oklch(1 0 0 / 8%)" }}
          aria-hidden="true"
        />

        {/* Input row */}
        <div className="flex items-center gap-2 px-3 py-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Küresel Sohbete mesaj yaz..."
            className="flex-1 bg-transparent outline-none text-[11px] placeholder:text-[oklch(0.32_0.01_250)]"
            style={{ color: "oklch(0.78 0.005 250)" }}
            aria-label="Mesaj yaz"
          />
          <button
            onClick={handleSend}
            className="flex-shrink-0 p-1.5 rounded-lg transition-all duration-150 active:scale-90"
            style={{
              background: "oklch(0.72 0.18 195 / 15%)",
              border: "1px solid oklch(0.72 0.18 195 / 30%)",
              color: "oklch(0.72 0.18 195)",
            }}
            aria-label="Mesajı gönder"
          >
            <SendHorizonal className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}

function ChatLine({
  flag,
  role,
  roleColor,
  name,
  text,
  isLast,
}: ChatMessage & { isLast: boolean }) {
  return (
    <div
      className="flex items-start gap-1.5 px-3 py-2 transition-colors"
      style={{
        borderBottom: isLast ? "none" : "1px solid oklch(1 0 0 / 4%)",
      }}
    >
      <span className="text-[13px] leading-none flex-shrink-0 mt-0.5">
        {flag}
      </span>
      <p className="text-[11px] leading-relaxed min-w-0">
        <span
          className="font-bold text-[10px] uppercase tracking-wide mr-0.5"
          style={{ color: roleColor }}
        >
          [{role}]
        </span>{" "}
        <span
          className="font-semibold"
          style={{ color: "oklch(0.78 0.005 250)" }}
        >
          {name}:
        </span>{" "}
        <span style={{ color: "oklch(0.58 0.008 250)" }}>{text}</span>
      </p>
    </div>
  )
}
