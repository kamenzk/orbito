const icons = {
  home: <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z" />,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
  link: <><path d="M10 13a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.7-5.7l-1.7 1.7" /><path d="M14 11a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.7 5.7l1.7-1.7" /></>,
  users: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2H3Zm13-15a3 3 0 0 1 0 6m2 3.1a4 4 0 0 1 3 3.9v2" /></>,
  device: <><rect x="7" y="2.5" width="10" height="19" rx="2" /><path d="M11 18.5h2" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  arrow: <path d="M4.5 12h14m-5-5 5 5-5 5" />,
  diagonal: <path d="M6 18 18 6M8 6h10v10" />,
  chevron: <path d="m9 6 6 6-6 6" />,
  refresh: <path d="M20.5 10A8.5 8.5 0 1 0 19 17m1.5-12v5h-5" />,
  wallet: <><path d="M19 8V5a2 2 0 0 0-2-2L5 5.5A2.5 2.5 0 0 0 3 8v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2m-18-8h16a2 2 0 0 1 2 2v2" /><path d="M17 12h5v4h-5a2 2 0 0 1 0-4Z" /></>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  cross: <path d="m6 6 12 12M18 6 6 18" />,
  star: <path d="m12 3 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3-5.7-3-5.7 3 1.1-6.3-4.6-4.5 6.4-.9L12 3Z" />,
  sparkle: <path d="M12 2.5c1 6 3.5 8.5 9.5 9.5-6 1-8.5 3.5-9.5 9.5-1-6-3.5-8.5-9.5-9.5C8.5 11 11 8.5 12 2.5Z" />,
  gift: <><rect x="3" y="8" width="18" height="4" rx="1" /><path d="M5 12v8h14v-8M12 8v12m0-12s0-4-3-4a2 2 0 0 0 0 4m3 0s0-4 3-4a2 2 0 0 1 0 4" /></>,
  history: <path d="M3 12a9 9 0 1 1 2.6 6.4M3 7v5h5m4-5v5l3 2" />,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></>,
  offline: <path d="M3 8a15 15 0 0 1 4.3-2.6m4.2-1.1A15 15 0 0 1 21 8m-3 4a9 9 0 0 0-3.1-1.6M6 12a10 10 0 0 1 4-1.8M9 16a5 5 0 0 1 6 0M12 20h.01M3 3l18 18" />,
  key: <><circle cx="8" cy="9" r="4" /><path d="m11 12 9 9m-3-3 2-2m-5-1 2-2" /></>,
  orbit: <><circle cx="12" cy="12" r="5.5" /><ellipse cx="12" cy="12" rx="10.7" ry="3.2" transform="rotate(-37 12 12)" /><path d="M18.5 3.5h.01" /></>,
}

export type IconName = keyof typeof icons

export function Icon({ name, size = 22, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {icons[name]}
    </svg>
  )
}

export function Rocket({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 154 132" fill="none" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="m18 101 15-15M19 115l22-22m2 18 8-8" />
      <path d="M26 26v18m-9-9h18m101 35v14m-7-7h14m-10-64v10m-5-5h10" />
      <circle cx="39" cy="18" r="2.3" fill="#fff" />
      <circle cx="124" cy="101" r="3" fill="#fff" />
      <path d="M65 91c-5 12-21 18-21 18s1-17 12-24" fill="#C8F477" />
      <path d="M57 60c-13 1-23 9-27 19l24-3m36 17c-2 14-10 23-21 27l3-25" fill="#7C9BFF" />
      <path d="M54 81c0-27 21-48 53-56 8-2 13-2 15-1 3 3 0 17-2 22-8 28-27 48-52 52L54 81Z" fill="#0F172A" transform="translate(3 4)" />
      <path d="M54 81c0-27 21-48 53-56 8-2 13-2 15-1 3 3 0 17-2 22-8 28-27 48-52 52L54 81Z" fill="#fff" />
      <path d="M105 26c1 10 7 17 15 20 2-5 5-19 2-22-3-1-9 0-17 2Z" fill="#7C9BFF" />
      <path d="m55 76 19 21-7 5-16-17 4-9Z" fill="#7C9BFF" />
      <circle cx="89" cy="61" r="16" fill="#DAE6FF" />
      <circle cx="84" cy="60" r="1.6" fill="#0F172A" stroke="none" />
      <circle cx="94" cy="60" r="1.6" fill="#0F172A" stroke="none" />
      <path d="M86 65c1.5 2 4.5 2 6 0" strokeWidth="1.7" />
    </svg>
  )
}

export function Planet({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 132 102" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <circle cx="69" cy="49" r="29" fill="#0F172A" transform="translate(3 3)" />
      <circle cx="69" cy="49" r="29" fill="#BBCFFF" />
      <path d="M49 36c3-5 8-8 13-9" stroke="#fff" strokeWidth="3" />
      <path d="M44 43C29 54 22 64 25 69c5 8 27 4 52-9s41-29 37-36c-3-5-14-4-25 0" />
      <path d="M56 52h.01m14-7h.01" strokeWidth="3.8" />
      <path d="M63 54c2 .5 4 0 5-2" />
      <path d="M103 70c.7 5 2.5 7 7.5 7.5-5 .6-6.8 2.5-7.5 7.5-.8-5-2.5-6.9-7.5-7.5 5-.6 6.7-2.5 7.5-7.5Z" fill="#FACC15" />
      <path d="M26 17v13m-6.5-6.5h13" />
      <circle cx="114" cy="53" r="2.4" fill="#C8F477" />
    </svg>
  )
}
