export function BrandLogo({ name = 'SigiHR', tone = 'dark' }: { name?: string; tone?: 'dark' | 'light' }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        width="28"
        height="28"
        viewBox="0 0 1024 1024"
        aria-hidden="true"
        className="shrink-0 rounded-[7px]"
      >
        <defs>
          <linearGradient id="sigi-brand-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2490EF" />
            <stop offset="1" stopColor="#1B6FC9" />
          </linearGradient>
        </defs>
        <rect width="1024" height="1024" rx="230" fill="url(#sigi-brand-grad)" />
        <rect x="300" y="292" width="86" height="440" rx="43" fill="#fff" />
        <rect x="638" y="292" width="86" height="440" rx="43" fill="#fff" />
        <rect x="386" y="498" width="252" height="84" fill="#fff" />
        <circle cx="512" cy="372" r="54" fill="#fff" />
      </svg>
      <span
        className={`text-lg font-extrabold tracking-tight ${
          tone === 'light' ? 'text-paper' : 'text-ink'
        }`}
      >
        {name}
      </span>
    </span>
  )
}
