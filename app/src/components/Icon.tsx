// 🖊️ Thin line icons (24×24, stroke-based) used across the app
const paths = {
  search: <><circle cx="11" cy="11" r="7.5" /><path d="m21 21-4.5-4.5" /></>,
  sliders: <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" />,
  bell: <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></>,
  heart: <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />,
  clock: <><circle cx="12" cy="12" r="9.5" /><path d="M12 7v5l3.5 2" /></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  home: <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1Z" />,
  compass: <><circle cx="12" cy="12" r="9.5" /><path d="m16 8-2.5 5.5L8 16l2.5-5.5Z" /></>,
  calendar: <><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" /></>,
  user: <><circle cx="12" cy="8" r="4.5" /><path d="M20 21a8 8 0 0 0-16 0" /></>,
  back: <path d="m12 19-7-7 7-7M19 12H5" />,
  share: <><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" /><path d="m16 6-4-4-4 4M12 2v13" /></>,
  chevronDown: <path d="m6 9 6 6 6-6" />,
  chevronRight: <path d="m9 18 6-6-6-6" />,
  info: <><circle cx="12" cy="12" r="9.5" /><path d="M12 16v-4M12 8h.01" /></>,
  sunrise: <path d="M12 2v6M4.9 10.9l1.4 1.4M2 18h2M20 18h2M19.1 10.9l-1.4 1.4M22 22H2M8 5l4-3 4 3M16 18a4 4 0 0 0-8 0" />,
  gem: <><path d="M6 3h12l4 6-10 13L2 9Z" /><path d="M11 3 8 9l4 13 4-13-3-6M2 9h20" /></>,
  film: <><path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z" /><path d="m6.2 5.3 3.1 3.9M12.4 3.4l3.1 4M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" /></>,
  waterfall: <path d="M4 3v18M20 3v18M9 3v14M15 3v14M12 3v18M7 21h10" />,
  glacier: <><path d="m8 3 4 8 5-5 5 15H2Z" /><path d="M4.5 15c2.5-1.5 5-1.4 7.5.4 2.7 1.9 5.4 2 8 .2" /></>,
  waves: <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />,
  camera: <><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3Z" /><circle cx="12" cy="13" r="3" /></>,
  geyser: <path d="M12 22v-8M8 22h8M12 10c-2-2 0-4-1-6M15 11c1-2 3-2 2-5M9 11c-1-2-3-2-2-5" />,
  landmark: <path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l8 5H4Z" />,
} as const

export type IconName = keyof typeof paths

export function Icon({ name, size = 22, filled = false }: { name: IconName; size?: number; filled?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}

// ⛵ Pink Viking longship mark with a mountain line
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 80" fill="none" aria-hidden="true">
      <path d="M58 6v46" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M58 9c14 2 26 8 30 20-10-3-20-3-30 0Z" fill="currentColor" />
      <path d="M58 12c-12 3-20 10-22 21 7-3 15-4 22-3Z" fill="currentColor" opacity="0.85" />
      <path d="M2 60 18 44l8 7 10-11" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M26 52h70c6 0 10-4 12-10 4 1 6 5 4 10-3 9-12 16-24 16H44c-9 0-15-6-18-16Z" fill="currentColor" />
      <path d="M26 52c-4-2-6-7-3-11 3-3 7-1 8 3" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="48" cy="58" r="2.5" fill="#fff" opacity="0.7" />
      <circle cx="60" cy="58" r="2.5" fill="#fff" opacity="0.7" />
      <circle cx="72" cy="58" r="2.5" fill="#fff" opacity="0.7" />
      <circle cx="84" cy="58" r="2.5" fill="#fff" opacity="0.7" />
    </svg>
  )
}
