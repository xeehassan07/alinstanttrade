/**
 * A clean, pixel-perfect trading-dashboard illustration used in the hero.
 * Pure inline SVG - no external assets, scales crisply at any size, and stays
 * on-brand with the light minimal theme.
 */
export default function DashboardMockup() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-white shadow-xl shadow-slate-200/60">
      <svg
        viewBox="0 0 560 470"
        className="h-auto w-full"
        role="img"
        aria-label="Al Instant Trade trading dashboard preview"
      >
        <defs>
          <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Window frame */}
        <rect x="0" y="0" width="560" height="470" rx="16" fill="#ffffff" />

        {/* Title bar */}
        <rect x="0" y="0" width="560" height="48" rx="16" fill="#f8fafc" />
        <rect x="0" y="32" width="560" height="16" fill="#f8fafc" />
        <line x1="0" y1="48" x2="560" y2="48" stroke="#eef2f7" />

        <circle cx="24" cy="24" r="4" fill="#fca5a5" />
        <circle cx="40" cy="24" r="4" fill="#fcd34d" />
        <circle cx="56" cy="24" r="4" fill="#a7f3d0" />
        <text
          x="280"
          y="28"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
          fontSize="12"
          fill="#94a3b8"
        >
          Al Instant Trade - Dashboard
        </text>

        {/* KPI tiles */}
        {[
          { x: 20, label: "Total balance", value: "$24,180.50", delta: "+18.2% this month", deltaColor: "#059669" },
          { x: 198, label: "AI confidence", value: "87%", delta: "High · 24/7", deltaColor: "#2563eb" },
          { x: 376, label: "Open positions", value: "6", delta: "+2 today", deltaColor: "#059669" },
        ].map((t) => (
          <g key={t.x}>
            <rect x={t.x} y="62" width="164" height="70" rx="10" fill="#f8fafc" stroke="#eef2f7" />
            <text x={t.x + 14} y="84" fontFamily="Plus Jakarta Sans, system-ui, sans-serif" fontSize="11" fill="#94a3b8">
              {t.label}
            </text>
            <text x={t.x + 14} y="112" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="19" fontWeight="600" fill="#0f172a">
              {t.value}
            </text>
            <text x={t.x + 14} y="126" fontFamily="Plus Jakarta Sans, system-ui, sans-serif" fontSize="11" fontWeight="500" fill={t.deltaColor}>
              {t.delta}
            </text>
          </g>
        ))}

        {/* Chart gridlines */}
        {[204, 248, 292, 336].map((y) => (
          <line key={y} x1="40" y1={y} x2="520" y2={y} stroke="#f1f5f9" strokeWidth="1" />
        ))}

        {/* Area + line */}
        <path
          d="M40 336 L84 318 L128 326 L172 296 L216 308 L260 272 L304 284 L348 250 L392 262 L436 226 L480 240 L520 204 L520 336 Z"
          fill="url(#area)"
        />
        <path
          d="M40 336 L84 318 L128 326 L172 296 L216 308 L260 272 L304 284 L348 250 L392 262 L436 226 L480 240 L520 204"
          fill="none"
          stroke="#2563eb"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* AI signal annotation */}
        <circle cx="348" cy="250" r="5" fill="#2563eb" stroke="#ffffff" strokeWidth="2.5" />
        <rect x="270" y="206" width="100" height="22" rx="11" fill="#ffffff" stroke="#e2e8f0" />
        <text x="320" y="221" textAnchor="middle" fontFamily="Plus Jakarta Sans, system-ui, sans-serif" fontSize="10" fontWeight="600" fill="#2563eb">
          AI buy signal
        </text>

        {/* Axis labels */}
        {[
          { x: 60, label: "Jan" },
          { x: 213, label: "Apr" },
          { x: 366, label: "Jul" },
          { x: 520, label: "Now" },
        ].map((a) => (
          <text key={a.x} x={a.x} y="352" textAnchor="middle" fontFamily="Plus Jakarta Sans, system-ui, sans-serif" fontSize="10" fill="#94a3b8">
            {a.label}
          </text>
        ))}

        {/* AI signal banner */}
        <rect x="20" y="366" width="520" height="68" rx="12" fill="#eff6ff" stroke="#dbeafe" />
        <path d="M40 384 L43 393 L52 396 L43 399 L40 408 L37 399 L28 396 L37 393 Z" fill="#2563eb" />
        <text x="64" y="391" fontFamily="Plus Jakarta Sans, system-ui, sans-serif" fontSize="11" fontWeight="600" fill="#1e40af">
          AI signal detected
        </text>
        <text x="64" y="411" fontFamily="Plus Jakarta Sans, system-ui, sans-serif" fontSize="13" fontWeight="600" fill="#0f172a">
          ETH/USD · Strong Buy · 87% confidence
        </text>
        <rect x="468" y="384" width="54" height="28" rx="9" fill="#2563eb" />
        <text x="495" y="403" textAnchor="middle" fontFamily="Plus Jakarta Sans, system-ui, sans-serif" fontSize="12" fontWeight="600" fill="#ffffff">
          View
        </text>
      </svg>
    </div>
  );
}
