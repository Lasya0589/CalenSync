type HeroImageProps = {
  month: number;
  alt: string;
};

const MONTH_SCENES = [
  { sky: ["#8ecae6", "#219ebc"], peak: "#1d3557", accent: "#ffb703" },
  { sky: ["#cdb4db", "#a2d2ff"], peak: "#5c4d7d", accent: "#ffafcc" },
  { sky: ["#b7e4c7", "#74c69d"], peak: "#2d6a4f", accent: "#ffd60a" },
  { sky: ["#90e0ef", "#48cae4"], peak: "#0077b6", accent: "#ffd166" },
  { sky: ["#95d5b2", "#52b788"], peak: "#1b4332", accent: "#f4a261" },
  { sky: ["#ffe066", "#f77f00"], peak: "#6a4c93", accent: "#fcbf49" },
  { sky: ["#4cc9f0", "#4361ee"], peak: "#3a0ca3", accent: "#f72585" },
  { sky: ["#ff9f1c", "#ffbf69"], peak: "#6a040f", accent: "#ffd166" },
  { sky: ["#f4a261", "#e76f51"], peak: "#264653", accent: "#e9c46a" },
  { sky: ["#e5989b", "#b5838d"], peak: "#6d597a", accent: "#f4acb7" },
  { sky: ["#a3b18a", "#588157"], peak: "#3a5a40", accent: "#dad7cd" },
  { sky: ["#90a8d8", "#6c8ebf"], peak: "#2b3a67", accent: "#e0fbfc" },
] as const;

export function HeroImage({ month, alt }: HeroImageProps) {
  const scene = MONTH_SCENES[month] ?? MONTH_SCENES[0];

  return (
    <div className="hero-wrap">
      <svg
        className="hero-image"
        viewBox="0 0 800 500"
        role="img"
        aria-label={alt}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={`sky-${month}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={scene.sky[0]} />
            <stop offset="100%" stopColor={scene.sky[1]} />
          </linearGradient>
        </defs>
        <rect width="800" height="500" fill={`url(#sky-${month})`} />
        <circle cx="620" cy="110" r="48" fill={scene.accent} opacity="0.9" />
        <path
          d="M0 360 L180 220 L320 310 L470 170 L640 300 L800 210 L800 500 L0 500 Z"
          fill={scene.peak}
          opacity="0.55"
        />
        <path
          d="M0 400 L240 290 L420 360 L560 250 L800 340 L800 500 L0 500 Z"
          fill={scene.peak}
          opacity="0.85"
        />
        <path
          d="M0 430 L120 360 L280 410 L500 320 L700 390 L800 350 L800 500 L0 500 Z"
          fill="#0f172a"
          opacity="0.35"
        />
      </svg>
      <div className="hero-slice" />
    </div>
  );
}
