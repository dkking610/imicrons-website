type BrandLogoProps = {
  variant?: "full" | "mark";
  tone?: "light" | "dark";
  className?: string;
  showTagline?: boolean;
};

export function BrandLogo({ variant = "full", tone = "light", className = "", showTagline = false }: BrandLogoProps) {
  const textColor = tone === "dark" ? "#F8FFFC" : "#071411";
  const subColor = tone === "dark" ? "rgba(248,255,252,0.62)" : "rgba(15,61,54,0.58)";

  return (
    <svg
      viewBox={variant === "mark" ? "0 0 64 64" : showTagline ? "0 0 276 82" : "0 0 276 64"}
      role="img"
      aria-label={variant === "mark" ? "imicrons icon mark" : "imicrons logo"}
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="brandMarkA" x1="12" y1="10" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0F766E" />
          <stop offset="0.48" stopColor="#3FB7AC" />
          <stop offset="1" stopColor="#C7922B" />
        </linearGradient>
        <linearGradient id="brandMarkB" x1="22" y1="15" x2="47" y2="49" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F8FFFC" stopOpacity="0.95" />
          <stop offset="1" stopColor="#CCFBF1" stopOpacity="0.56" />
        </linearGradient>
        <filter id="brandSoftShadow" x="-20%" y="-20%" width="140%" height="150%" colorInterpolationFilters="sRGB">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0F766E" floodOpacity="0.18" />
        </filter>
      </defs>

      <g filter="url(#brandSoftShadow)">
        <path
          d="M31.879 5.69C36.141 2.954 41.844 4.24 44.489 8.56l15.04 24.558c2.645 4.319 1.225 9.989-3.14 12.538L31.574 60.15c-4.366 2.548-9.972.998-12.397-3.426L5.412 31.614c-2.424-4.424-.72-10.012 3.769-12.36L31.879 5.69Z"
          fill="url(#brandMarkA)"
        />
        <path
          d="M29.346 15.033c2.309-1.51 5.407-.817 6.862 1.535L47.34 34.56c1.455 2.352.657 5.43-1.765 6.81L27.948 51.412c-2.422 1.38-5.494.517-6.797-1.91L11.47 31.48c-1.303-2.427-.372-5.473 2.061-6.743l15.815-9.704Z"
          fill="url(#brandMarkB)"
          opacity="0.18"
        />
        <circle cx="31.8" cy="32" r="8.25" fill="#F8FFFC" fillOpacity="0.95" />
        <circle cx="31.8" cy="32" r="3.35" fill="#0F766E" />
        <path d="M35.3 31.95H48.2" stroke="#F8FFFC" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M37.25 24.7H48.2" stroke="#F8FFFC" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M37.25 39.25H48.2" stroke="#F8FFFC" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="50.9" cy="24.7" r="3.3" fill="#C7922B" />
        <circle cx="51" cy="31.95" r="3.3" fill="#CCFBF1" />
        <circle cx="50.9" cy="39.25" r="3.3" fill="#0F3D36" />
      </g>

      {variant === "full" && (
        <g>
          <text
            x="76"
            y="39"
            fill={textColor}
            fontFamily="var(--font-display), Plus Jakarta Sans, Inter, sans-serif"
            fontSize="34"
            fontWeight="900"
            letterSpacing="-1.2"
          >
            imicrons
          </text>
          <path d="M76 49H162" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
          <path d="M170 49H188" stroke="#C7922B" strokeWidth="3" strokeLinecap="round" />
          {showTagline && (
            <text
              x="76"
              y="72"
              fill={subColor}
              fontFamily="var(--font-sans), Inter, sans-serif"
              fontSize="11"
              fontWeight="800"
              letterSpacing="2.4"
            >
              SOFTWARE INTERNSHIPS
            </text>
          )}
        </g>
      )}
    </svg>
  );
}
