type LogoProps = {
  className?: string
}

export function Logo({ className }: LogoProps) {
  return (
    <svg
      aria-label="Obam Organik"
      className={className}
      role="img"
      viewBox="0 0 360 128"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      >
        <path d="M56 96c20-12 26-35 22-65M304 96c-20-12-26-35-22-65" />
        <path d="M71 78c-13 0-19-8-19-17 11 1 18 7 19 17ZM76 64c-12-3-17-12-14-20 11 4 16 11 14 20ZM79 48c-10-6-12-15-7-22 9 6 12 13 7 22ZM289 78c13 0 19-8 19-17-11 1-18 7-19 17ZM284 64c12-3 17-12 14-20-11 4-16 11-14 20ZM281 48c10-6 12-15 7-22-9 6-12 13-7 22Z" />
      </g>
      <text
        fill="currentColor"
        fontFamily="var(--font-heading)"
        fontSize="66"
        fontWeight="700"
        letterSpacing="2"
        textAnchor="middle"
        x="180"
        y="76"
      >
        OBAM
      </text>
      <text
        fill="currentColor"
        fontFamily="var(--font-sans)"
        fontSize="14"
        fontWeight="600"
        letterSpacing="8"
        textAnchor="middle"
        x="180"
        y="108"
      >
        ORGANİK
      </text>
    </svg>
  )
}
