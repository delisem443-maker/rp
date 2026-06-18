"use client"

import { useState } from "react"
import {
  TrendingUp,
  TrendingDown,
  Minus,
  AlertTriangle,
  Lock,
  Zap,
  Factory,
  Car,
  Armchair,
  ShoppingCart,
  ChevronRight,
  BarChart2,
  Gem,
  Cpu,
  Home as HomeIcon,
  Shield,
} from "lucide-react"

/* ─────────────────────────────────────── helpers ─── */

const C = {
  cyan: "oklch(0.72 0.18 195)",
  cyanDim: "oklch(0.72 0.18 195 / 14%)",
  cyanBorder: "oklch(0.72 0.18 195 / 30%)",
  green: "oklch(0.72 0.2 145)",
  greenDim: "oklch(0.72 0.2 145 / 12%)",
  greenBorder: "oklch(0.72 0.2 145 / 28%)",
  red: "oklch(0.62 0.22 27)",
  redDim: "oklch(0.62 0.22 27 / 12%)",
  redBorder: "oklch(0.62 0.22 27 / 30%)",
  orange: "oklch(0.68 0.19 50)",
  orangeDim: "oklch(0.68 0.19 50 / 12%)",
  orangeBorder: "oklch(0.68 0.19 50 / 30%)",
  gold: "oklch(0.78 0.16 80)",
  goldDim: "oklch(0.78 0.16 80 / 12%)",
  goldBorder: "oklch(0.78 0.16 80 / 28%)",
  purple: "oklch(0.65 0.2 290)",
  purpleDim: "oklch(0.65 0.2 290 / 12%)",
  purpleBorder: "oklch(0.65 0.2 290 / 28%)",
  panel: "oklch(0.13 0.015 250)",
  panelBorder: "oklch(1 0 0 / 8%)",
  panelHover: "oklch(0.16 0.015 250)",
  muted: "oklch(0.52 0.01 250)",
  mutedDim: "oklch(0.35 0.01 250)",
  fg: "oklch(0.92 0.005 250)",
}

/* ─────────────────────────── mini sparkline svg ─── */

function Sparkline({ up }: { up: boolean }) {
  const color = up ? C.green : C.red
  const points = up
    ? "0,18 6,14 12,16 18,10 24,12 30,6 36,8 42,3 48,5 54,1"
    : "0,2 6,6 12,4 18,10 24,8 30,14 36,12 42,17 48,15 54,19"
  return (
    <svg
      width="54"
      height="20"
      viewBox="0 0 54 20"
      fill="none"
      aria-hidden="true"
    >
      <polyline
        points={points}
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        style={{ filter: `drop-shadow(0 0 3px ${color})` }}
      />
    </svg>
  )
}

/* ─────────────────────────── section label ─── */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 px-4 mb-2 mt-5">
      <span
        className="w-1 h-4 rounded-full"
        style={{ background: C.cyan }}
        aria-hidden="true"
      />
      <h2
        className="text-[10px] font-semibold tracking-widest uppercase"
        style={{ color: C.muted }}
      >
        {children}
      </h2>
    </div>
  )
}

/* ─────────────────────────── buy button ─── */

function BuyButton({
  label = "SATIN AL",
  disabled = false,
  variant = "cyan",
}: {
  label?: string
  disabled?: boolean
  variant?: "cyan" | "green"
}) {
  const color = variant === "green" ? C.green : C.cyan
  const dimColor = variant === "green" ? C.greenDim : C.cyanDim
  const borderColor = variant === "green" ? C.greenBorder : C.cyanBorder
  return (
    <button
      disabled={disabled}
      className="px-3 py-1.5 rounded-md text-[10px] font-bold tracking-widest uppercase transition-all duration-150 active:scale-95"
      style={{
        background: disabled ? "oklch(1 0 0 / 5%)" : dimColor,
        border: `1px solid ${disabled ? "oklch(1 0 0 / 10%)" : borderColor}`,
        color: disabled ? C.mutedDim : color,
        cursor: disabled ? "not-allowed" : "pointer",
        letterSpacing: "0.08em",
      }}
      aria-label={label}
    >
      {label}
    </button>
  )
}

/* ─────────────────── STOCKS SECTION ─── */

function StockCard({
  ticker,
  name,
  price,
  change,
  up,
}: {
  ticker: string
  name: string
  price: string
  change: string
  up: boolean
}) {
  const changeColor = up ? C.green : C.red
  const changeDim = up ? C.greenDim : C.redDim
  const changeBorder = up ? C.greenBorder : C.redBorder
  const ChangeIcon = up ? TrendingUp : TrendingDown

  return (
    <div
      className="mx-4 mb-2 rounded-xl p-3 flex items-center gap-3"
      style={{
        background: C.panel,
        border: `1px solid ${C.panelBorder}`,
      }}
    >
      {/* Ticker badge */}
      <div
        className="w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center"
        style={{
          background: C.cyanDim,
          border: `1px solid ${C.cyanBorder}`,
        }}
      >
        <BarChart2
          className="w-4 h-4"
          style={{ color: C.cyan }}
          aria-hidden="true"
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-1.5">
          <span
            className="text-[10px] font-bold font-mono tracking-widest"
            style={{ color: C.cyan }}
          >
            {ticker}
          </span>
        </div>
        <p
          className="text-xs font-medium leading-tight truncate"
          style={{ color: C.fg }}
        >
          {name}
        </p>
        {/* Price + change row */}
        <div className="flex items-center gap-2 mt-0.5">
          <span
            className="text-sm font-bold font-mono"
            style={{ color: C.fg }}
          >
            {price}
          </span>
          <div
            className="flex items-center gap-0.5 px-1.5 py-0.5 rounded"
            style={{ background: changeDim, border: `1px solid ${changeBorder}` }}
          >
            <ChangeIcon
              className="w-2.5 h-2.5"
              style={{ color: changeColor }}
              aria-hidden="true"
            />
            <span
              className="text-[9px] font-bold font-mono"
              style={{ color: changeColor }}
            >
              {change}
            </span>
          </div>
        </div>
      </div>

      {/* Sparkline */}
      <div className="flex-shrink-0">
        <Sparkline up={up} />
      </div>

      {/* Buy */}
      <div className="flex-shrink-0">
        <BuyButton />
      </div>
    </div>
  )
}

/* ─────────────────── COMMODITY MINI CARDS ─── */

function CommodityCard({
  label,
  price,
  trend,
  icon: Icon,
  iconColor,
  iconBg,
  iconBorder,
  warning,
}: {
  label: string
  price: string
  trend: "up" | "down" | "stable" | "volatile"
  icon: React.ElementType
  iconColor: string
  iconBg: string
  iconBorder: string
  warning?: boolean
}) {
  const TrendIcon =
    trend === "up"
      ? TrendingUp
      : trend === "down"
      ? TrendingDown
      : trend === "volatile"
      ? Zap
      : Minus

  const trendColor =
    trend === "up"
      ? C.green
      : trend === "down"
      ? C.red
      : trend === "volatile"
      ? C.orange
      : C.muted

  return (
    <div
      className="flex-1 rounded-xl p-3 flex flex-col gap-2"
      style={{
        background: C.panel,
        border: `1px solid ${warning ? C.orangeBorder : C.panelBorder}`,
        minWidth: 0,
      }}
    >
      <div className="flex items-center justify-between">
        <div
          className="w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0"
          style={{ background: iconBg, border: `1px solid ${iconBorder}` }}
        >
          <Icon className="w-3.5 h-3.5" style={{ color: iconColor }} aria-hidden="true" />
        </div>
        <TrendIcon
          className="w-3.5 h-3.5"
          style={{ color: trendColor }}
          aria-hidden="true"
        />
      </div>
      <div>
        <p
          className="text-[9px] font-medium leading-none mb-1 truncate"
          style={{ color: C.muted }}
        >
          {label}
        </p>
        <p
          className="text-sm font-bold font-mono leading-none"
          style={{ color: C.fg }}
        >
          {price}
        </p>
        {warning && (
          <div className="flex items-center gap-0.5 mt-1">
            <AlertTriangle
              className="w-2.5 h-2.5"
              style={{ color: C.orange }}
              aria-hidden="true"
            />
            <span
              className="text-[8px] font-semibold"
              style={{ color: C.orange }}
            >
              Yüksek Volatilite
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

/* ─────────────────── REAL ESTATE ROWS ─── */

function RealEstateRow({
  name,
  price,
  bonus,
  locked,
  lockedReason,
}: {
  name: string
  price: string
  bonus?: string
  locked?: boolean
  lockedReason?: string
}) {
  return (
    <div
      className="mx-4 mb-2 rounded-xl p-3 flex items-center gap-3"
      style={{
        background: C.panel,
        border: `1px solid ${locked ? "oklch(1 0 0 / 6%)" : C.panelBorder}`,
        opacity: locked ? 0.7 : 1,
      }}
    >
      <div
        className="w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center"
        style={{
          background: locked ? "oklch(1 0 0 / 5%)" : C.goldDim,
          border: `1px solid ${locked ? "oklch(1 0 0 / 8%)" : C.goldBorder}`,
        }}
      >
        <HomeIcon
          className="w-4 h-4"
          style={{ color: locked ? C.mutedDim : C.gold }}
          aria-hidden="true"
        />
      </div>

      <div className="flex-1 min-w-0">
        <p
          className="text-xs font-semibold leading-tight"
          style={{ color: locked ? C.muted : C.fg }}
        >
          {name}
        </p>
        <p
          className="text-sm font-bold font-mono mt-0.5"
          style={{ color: locked ? C.muted : C.gold }}
        >
          {price}
        </p>
        {bonus && (
          <div className="flex items-center gap-1 mt-0.5">
            <Zap
              className="w-2.5 h-2.5"
              style={{ color: C.cyan }}
              aria-hidden="true"
            />
            <span
              className="text-[9px] font-medium"
              style={{ color: C.cyan }}
            >
              {bonus}
            </span>
          </div>
        )}
        {locked && lockedReason && (
          <div className="flex items-center gap-1 mt-0.5">
            <Lock
              className="w-2.5 h-2.5"
              style={{ color: C.red }}
              aria-hidden="true"
            />
            <span
              className="text-[9px] font-semibold"
              style={{ color: C.red }}
            >
              {lockedReason}
            </span>
          </div>
        )}
      </div>

      {locked ? (
        <div
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-md flex-shrink-0"
          style={{
            background: C.redDim,
            border: `1px solid ${C.redBorder}`,
          }}
        >
          <Lock className="w-3 h-3" style={{ color: C.red }} aria-hidden="true" />
          <span
            className="text-[9px] font-bold tracking-wide"
            style={{ color: C.red }}
          >
            KİLİTLİ
          </span>
        </div>
      ) : (
        <BuyButton label="YATIRIM YAP" variant="green" />
      )}
    </div>
  )
}

/* ─────────────────── GALLERY ROWS ─── */

function GalleryRow({
  name,
  price,
  features,
  requiresApproval,
  approvalText,
}: {
  name: string
  price: string
  features?: string
  requiresApproval?: boolean
  approvalText?: string
}) {
  return (
    <div
      className="mx-4 mb-2 rounded-xl p-3 flex items-center gap-3"
      style={{
        background: C.panel,
        border: `1px solid ${requiresApproval ? C.orangeBorder : C.panelBorder}`,
        opacity: requiresApproval ? 0.75 : 1,
      }}
    >
      <div
        className="w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center"
        style={{
          background: requiresApproval ? C.orangeDim : C.purpleDim,
          border: `1px solid ${requiresApproval ? C.orangeBorder : C.purpleBorder}`,
        }}
      >
        {requiresApproval ? (
          <Shield
            className="w-4 h-4"
            style={{ color: C.orange }}
            aria-hidden="true"
          />
        ) : (
          <Car
            className="w-4 h-4"
            style={{ color: C.purple }}
            aria-hidden="true"
          />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p
          className="text-xs font-semibold leading-tight"
          style={{ color: requiresApproval ? C.muted : C.fg }}
        >
          {name}
        </p>
        <p
          className="text-sm font-bold font-mono mt-0.5"
          style={{ color: requiresApproval ? C.muted : C.purple }}
        >
          {price}
        </p>
        {features && (
          <div className="flex items-center gap-1 mt-0.5">
            <Zap
              className="w-2.5 h-2.5"
              style={{ color: C.purple }}
              aria-hidden="true"
            />
            <span
              className="text-[9px] font-medium"
              style={{ color: C.purple }}
            >
              {features}
            </span>
          </div>
        )}
        {requiresApproval && approvalText && (
          <div className="flex items-center gap-1 mt-0.5">
            <AlertTriangle
              className="w-2.5 h-2.5"
              style={{ color: C.orange }}
              aria-hidden="true"
            />
            <span
              className="text-[9px] font-semibold"
              style={{ color: C.orange }}
            >
              {approvalText}
            </span>
          </div>
        )}
      </div>

      {requiresApproval ? (
        <div
          className="flex items-center gap-1 px-2 py-1.5 rounded-md flex-shrink-0"
          style={{
            background: C.orangeDim,
            border: `1px solid ${C.orangeBorder}`,
          }}
        >
          <AlertTriangle
            className="w-3 h-3"
            style={{ color: C.orange }}
            aria-hidden="true"
          />
          <span
            className="text-[9px] font-bold"
            style={{ color: C.orange }}
          >
            ONAY GEREKLİ
          </span>
        </div>
      ) : (
        <BuyButton />
      )}
    </div>
  )
}

/* ─────────────────── CATEGORY TABS ─── */

const TABS = [
  { id: "stocks", label: "Hisseler" },
  { id: "commodity", label: "Emtia & Kripto" },
  { id: "realestate", label: "Gayrimenkul" },
  { id: "gallery", label: "Galeri" },
]

/* ─────────────────── MAIN EXPORT ─── */

export function PazarScreen() {
  const [activeTab, setActiveTab] = useState("stocks")

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* ── Page Header ── */}
      <div className="px-4 pt-3 pb-2">
        <h1
          className="text-lg font-bold tracking-tight text-balance"
          style={{ color: C.fg }}
        >
          Küresel & Yerel Pazar
        </h1>
        <p
          className="text-[11px] leading-relaxed mt-0.5"
          style={{ color: C.muted }}
        >
          Varlıklarınızı yönetin, şirketlere yatırım yapın veya mülk edinin.
        </p>
      </div>

      {/* ── Category Tabs ── */}
      <div
        className="flex items-center gap-2 px-4 pb-1 overflow-x-auto"
        style={{ scrollbarWidth: "none" }}
        role="tablist"
        aria-label="Pazar kategorileri"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              role="tab"
              aria-selected={isActive}
              className="flex-shrink-0 px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all duration-150 active:scale-95"
              style={{
                background: isActive ? C.cyanDim : "transparent",
                border: `1px solid ${isActive ? C.cyanBorder : "oklch(1 0 0 / 8%)"}`,
                color: isActive ? C.cyan : C.muted,
                boxShadow: isActive
                  ? `0 0 8px oklch(0.72 0.18 195 / 20%)`
                  : "none",
              }}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* thin divider */}
      <div
        className="mx-4 mt-2 mb-1"
        style={{ height: "1px", background: "oklch(1 0 0 / 6%)" }}
        aria-hidden="true"
      />

      {/* ── Scrollable content ── */}
      <div className="flex-1 overflow-y-auto pb-2">

        {/* ═══ 1. BORSA & ŞİRKET HİSSELERİ ═══ */}
        <SectionLabel>Borsa & Şirket Hisseleri</SectionLabel>

        <StockCard
          ticker="ASLSN"
          name="ASELSAN Savunma Sanayi"
          price="$42.50"
          change="+5.4%"
          up
        />
        <StockCard
          ticker="CHNL"
          name="Çin Lojistik Holding"
          price="$18.20"
          change="-2.1%"
          up={false}
        />

        {/* ═══ 2. EMTİA & KRİPTO ═══ */}
        <SectionLabel>Emtia & Kripto</SectionLabel>

        <div className="flex gap-2 px-4">
          <CommodityCard
            label="24K Altın (ONS)"
            price="$2.350"
            trend="stable"
            icon={Gem}
            iconColor={C.gold}
            iconBg={C.goldDim}
            iconBorder={C.goldBorder}
          />
          <CommodityCard
            label="Gümüş (ONS)"
            price="$28.40"
            trend="up"
            icon={Armchair}
            iconColor={C.muted}
            iconBg="oklch(0.52 0.01 250 / 12%)"
            iconBorder="oklch(0.52 0.01 250 / 25%)"
          />
          <CommodityCard
            label="ResCoin (RSC)"
            price="$1.450"
            trend="volatile"
            icon={Cpu}
            iconColor={C.orange}
            iconBg={C.orangeDim}
            iconBorder={C.orangeBorder}
            warning
          />
        </div>

        {/* ═══ 3. GAYRİMENKUL ═══ */}
        <SectionLabel>Gayrimenkul</SectionLabel>

        <RealEstateRow
          name="Boğazda Makam Malikânesi"
          price="$12.000.000"
          locked
          lockedReason="Yetersiz Bakiye"
        />
        <RealEstateRow
          name="Ticari Fabrika Arazisi (Ankara)"
          price="$250.000"
          bonus="+%5 Üretim Bonusu Sağlar"
        />

        {/* ═══ 4. GALERİ ═══ */}
        <SectionLabel>Galeri</SectionLabel>

        <GalleryRow
          name="Zırhlı S-Class Makam Aracı"
          price="$85.000"
          features="+10 Prestij, Suikast Koruması"
        />
        <GalleryRow
          name="Sikorsky Helikopter"
          price="$1.200.000"
          requiresApproval
          approvalText="Askeri Onay Gerekli"
        />

        <div className="h-2" />
      </div>
    </div>
  )
}
