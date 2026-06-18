"use client"

export function DunyaHaritasi() {
  // Simplified but recognizable world region shapes as SVG paths
  // These are stylized geometric approximations for a "command terminal map" feel
  const regions = {
    // North America
    northAmerica: "M 60 45 L 110 40 L 125 50 L 130 65 L 120 80 L 100 85 L 80 90 L 65 80 L 55 65 Z",
    // USA specifically (lower 48)
    usa: "M 68 62 L 108 58 L 118 62 L 122 72 L 112 78 L 82 80 L 66 75 Z",
    // Greenland
    greenland: "M 118 25 L 138 22 L 148 28 L 145 38 L 130 42 L 118 38 Z",
    // South America
    southAmerica: "M 95 90 L 118 88 L 128 98 L 125 120 L 115 138 L 103 140 L 95 130 L 88 112 L 90 98 Z",
    // Europe
    europe: "M 158 38 L 190 35 L 200 42 L 195 55 L 182 60 L 165 58 L 155 50 Z",
    // EU core (slightly different shade)
    euCore: "M 160 42 L 185 40 L 193 47 L 188 55 L 170 56 L 158 50 Z",
    // Africa
    africa: "M 162 65 L 195 62 L 210 72 L 212 95 L 205 120 L 193 130 L 178 128 L 165 115 L 158 92 L 160 75 Z",
    // Russia
    russia: "M 195 25 L 300 20 L 312 30 L 308 48 L 270 55 L 225 52 L 198 42 Z",
    // Middle East
    middleEast: "M 198 60 L 228 58 L 235 68 L 228 78 L 205 80 L 195 72 Z",
    // Turkey
    turkey: "M 195 54 L 222 52 L 228 57 L 225 64 L 205 66 L 193 61 Z",
    // Central Asia
    centralAsia: "M 228 38 L 268 36 L 272 50 L 255 56 L 228 55 Z",
    // South Asia
    southAsia: "M 238 58 L 270 56 L 278 68 L 272 80 L 252 82 L 238 74 Z",
    // Southeast Asia
    seAsia: "M 272 68 L 300 65 L 308 75 L 300 88 L 280 85 L 268 78 Z",
    // China
    china: "M 268 36 L 308 32 L 318 42 L 315 58 L 298 65 L 272 62 L 265 50 Z",
    // Japan
    japan: "M 318 40 L 326 38 L 330 44 L 326 52 L 318 50 Z",
    // Australia
    australia: "M 278 108 L 315 105 L 322 115 L 318 130 L 300 135 L 280 128 L 272 118 Z",
    // Antarctica hint
    antarctica: "M 80 148 L 315 148 L 315 155 L 80 155 Z",
  }

  type RegionStyle = "green" | "blue" | "red" | "neutral" | "dark"

  const regionStyles: Record<RegionStyle, { fill: string; stroke: string; glow?: string }> = {
    green: {
      fill: "oklch(0.72 0.2 145 / 25%)",
      stroke: "oklch(0.72 0.2 145 / 70%)",
      glow: "oklch(0.72 0.2 145 / 40%)",
    },
    blue: {
      fill: "oklch(0.65 0.2 235 / 25%)",
      stroke: "oklch(0.65 0.2 235 / 70%)",
      glow: "oklch(0.65 0.2 235 / 40%)",
    },
    red: {
      fill: "oklch(0.62 0.22 27 / 25%)",
      stroke: "oklch(0.62 0.22 27 / 70%)",
      glow: "oklch(0.62 0.22 27 / 40%)",
    },
    neutral: {
      fill: "oklch(0.22 0.01 250 / 80%)",
      stroke: "oklch(0.35 0.01 250 / 40%)",
    },
    dark: {
      fill: "oklch(0.15 0.01 250 / 60%)",
      stroke: "oklch(0.25 0.01 250 / 30%)",
    },
  }

  // Map each region path to its style key
  const regionMap: Array<{ path: string; style: RegionStyle; id: string }> = [
    { path: regions.northAmerica, style: "neutral", id: "na" },
    { path: regions.usa,          style: "green",   id: "usa" },
    { path: regions.greenland,    style: "dark",     id: "gl" },
    { path: regions.southAmerica, style: "neutral",  id: "sa" },
    { path: regions.europe,       style: "neutral",  id: "eu-bg" },
    { path: regions.euCore,       style: "blue",     id: "eu" },
    { path: regions.africa,       style: "neutral",  id: "af" },
    { path: regions.russia,       style: "red",      id: "ru" },
    { path: regions.middleEast,   style: "neutral",  id: "me" },
    { path: regions.turkey,       style: "green",    id: "tr" },
    { path: regions.centralAsia,  style: "neutral",  id: "ca" },
    { path: regions.southAsia,    style: "neutral",  id: "sas" },
    { path: regions.seAsia,       style: "neutral",  id: "sea" },
    { path: regions.china,        style: "blue",     id: "cn" },
    { path: regions.japan,        style: "neutral",  id: "jp" },
    { path: regions.australia,    style: "neutral",  id: "au" },
    { path: regions.antarctica,   style: "dark",     id: "ant" },
  ]

  return (
    <section className="px-4">
      {/* Section heading */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div
            className="w-0.5 h-4 rounded-full"
            style={{ background: "oklch(0.72 0.18 195)" }}
            aria-hidden="true"
          />
          <h2
            className="text-[11px] font-bold tracking-widest uppercase"
            style={{ color: "oklch(0.55 0.01 250)" }}
          >
            Diplomatik Erişim &amp; Vizeler
          </h2>
        </div>
      </div>

      <div
        className="rounded-xl overflow-hidden"
        style={{
          background: "oklch(0.10 0.012 250)",
          border: "1px solid oklch(1 0 0 / 10%)",
        }}
      >
        {/* Map SVG */}
        <div className="relative w-full" style={{ aspectRatio: "16/7" }}>
          <svg
            viewBox="0 0 390 170"
            className="w-full h-full"
            aria-label="Dünya haritası - diplomatik erişim"
            role="img"
          >
            {/* Ocean background */}
            <rect width="390" height="170" fill="oklch(0.10 0.012 250)" />

            {/* Grid lines — terminal feel */}
            {[0, 30, 60, 90, 120, 150].map((y) => (
              <line
                key={`h-${y}`}
                x1="0" y1={y} x2="390" y2={y}
                stroke="oklch(1 0 0 / 3%)"
                strokeWidth="0.5"
              />
            ))}
            {[0, 65, 130, 195, 260, 325, 390].map((x) => (
              <line
                key={`v-${x}`}
                x1={x} y1="0" x2={x} y2="170"
                stroke="oklch(1 0 0 / 3%)"
                strokeWidth="0.5"
              />
            ))}

            {/* Glow filters */}
            <defs>
              <filter id="glow-green" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
              <filter id="glow-red" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
              <filter id="glow-blue" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>

            {/* Region shapes */}
            {regionMap.map(({ path, style, id }) => {
              const s = regionStyles[style]
              const needsGlow = style === "green" || style === "blue" || style === "red"
              const glowFilter =
                style === "green"
                  ? "url(#glow-green)"
                  : style === "blue"
                  ? "url(#glow-blue)"
                  : style === "red"
                  ? "url(#glow-red)"
                  : undefined
              return (
                <path
                  key={id}
                  d={path}
                  fill={s.fill}
                  stroke={s.stroke}
                  strokeWidth={needsGlow ? "1.2" : "0.6"}
                  filter={glowFilter}
                />
              )
            })}

            {/* Country label pins */}
            {/* USA */}
            <circle cx="93" cy="69" r="2" fill="oklch(0.72 0.2 145)" filter="url(#glow-green)" />
            <text x="96" y="72" fontSize="5" fill="oklch(0.72 0.2 145 / 90%)" fontFamily="monospace">ABD</text>

            {/* EU */}
            <circle cx="175" cy="47" r="2" fill="oklch(0.65 0.2 235)" filter="url(#glow-blue)" />
            <text x="178" y="50" fontSize="5" fill="oklch(0.65 0.2 235 / 90%)" fontFamily="monospace">AB</text>

            {/* Russia */}
            <circle cx="250" cy="35" r="2" fill="oklch(0.62 0.22 27)" filter="url(#glow-red)" />
            <text x="253" y="38" fontSize="5" fill="oklch(0.62 0.22 27 / 90%)" fontFamily="monospace">RU</text>

            {/* China */}
            <circle cx="290" cy="48" r="2" fill="oklch(0.65 0.2 235)" filter="url(#glow-blue)" />
            <text x="293" y="51" fontSize="5" fill="oklch(0.65 0.2 235 / 90%)" fontFamily="monospace">ÇİN</text>

            {/* Turkey */}
            <circle cx="210" cy="58" r="2.5" fill="oklch(0.72 0.2 145)" filter="url(#glow-green)" />
            <text x="213" y="61" fontSize="5" fill="oklch(0.72 0.2 145)" fontWeight="bold" fontFamily="monospace">TR ★</text>
          </svg>
        </div>

        {/* Legend */}
        <div
          className="flex items-center justify-between px-3 py-2.5"
          style={{ borderTop: "1px solid oklch(1 0 0 / 8%)" }}
        >
          {[
            { color: "oklch(0.72 0.2 145)", label: "Serbest Dolaşım" },
            { color: "oklch(0.65 0.2 235)", label: "Vize Gerekli" },
            { color: "oklch(0.62 0.22 27)",  label: "Giriş Yasağı" },
          ].map(({ color, label }) => (
            <div key={label} className="flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{
                  background: color,
                  boxShadow: `0 0 4px ${color}`,
                }}
                aria-hidden="true"
              />
              <span
                className="text-[8px] font-mono"
                style={{ color: "oklch(0.45 0.01 250)" }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
