export function HeroFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center"
      aria-hidden="true"
    >
      {/* Subtle architectural ambient glow */}
      <div className="absolute h-72 w-72 rounded-full bg-[#5b8def]/[0.08] blur-[90px] sm:h-96 sm:w-96" />
      <div className="absolute h-56 w-56 translate-x-12 -translate-y-8 rounded-full bg-[#c8a97e]/[0.09] blur-[80px]" />

      {/* Precision SVG Orbital Topology */}
      <svg
        viewBox="0 0 520 520"
        className="relative h-[82%] w-[82%] max-h-[540px] max-w-[540px] opacity-90"
        fill="none"
      >
        <defs>
          <radialGradient id="coreGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d6dce5" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#5b8def" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#050507" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="260" cy="260" r="190" fill="url(#coreGrad)" />

        {/* Outer dashed reference ring */}
        <circle
          cx="260"
          cy="260"
          r="210"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
          strokeDasharray="4 10"
          className="animate-orbit-slow origin-center"
        />

        {/* Tilted orbital ellipses */}
        <g className="animate-orbit-reverse origin-center">
          <ellipse
            cx="260"
            cy="260"
            rx="178"
            ry="76"
            transform="rotate(-24 260 260)"
            stroke="rgba(200,169,126,0.38)"
            strokeWidth="1"
          />
          <circle cx="102" cy="196" r="4" fill="#c8a97e" />
          <circle cx="418" cy="324" r="3.5" fill="#d6dce5" />
        </g>

        <g className="animate-orbit-slow origin-center">
          <ellipse
            cx="260"
            cy="260"
            rx="168"
            ry="88"
            transform="rotate(38 260 260)"
            stroke="rgba(91,141,239,0.35)"
            strokeWidth="1"
          />
          <circle cx="136" cy="148" r="3.5" fill="#5b8def" />
          <circle cx="384" cy="372" r="4" fill="#d6dce5" />
        </g>

        {/* Wireframe octahedral core */}
        <g stroke="rgba(214,220,229,0.45)" strokeWidth="1">
          <polygon points="260,152 354,260 260,368 166,260" />
          <polygon
            points="260,186 322,260 260,334 198,260"
            stroke="rgba(200,169,126,0.55)"
          />
          <line x1="260" y1="152" x2="260" y2="368" stroke="rgba(255,255,255,0.12)" />
          <line x1="166" y1="260" x2="354" y2="260" stroke="rgba(255,255,255,0.12)" />
          <line x1="198" y1="260" x2="260" y2="152" stroke="rgba(255,255,255,0.1)" />
          <line x1="322" y1="260" x2="260" y2="152" stroke="rgba(255,255,255,0.1)" />
          <line x1="198" y1="260" x2="260" y2="368" stroke="rgba(255,255,255,0.1)" />
          <line x1="322" y1="260" x2="260" y2="368" stroke="rgba(255,255,255,0.1)" />
        </g>

        {/* Center core node */}
        <circle cx="260" cy="260" r="10" fill="#0f1116" stroke="#c8a97e" strokeWidth="1.5" />
        <circle cx="260" cy="260" r="3" fill="#f4f4f5" />

        {/* Constellation crosshairs */}
        <text
          x="260"
          y="36"
          textAnchor="middle"
          fill="rgba(161,161,170,0.5)"
          fontSize="10"
          fontFamily="monospace"
          letterSpacing="3"
        >
          SYS.TOPOLOGY // 01
        </text>
      </svg>
    </div>
  );
}
