// Hand-drawn SVG glyphs — one consistent 1.5px-stroke neon family.
const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function IconUser(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <rect x="3" y="4" width="18" height="16" rx="1.5" />
      <circle cx="9" cy="11" r="2.5" />
      <path d="M5.5 17c.7-1.8 2-2.7 3.5-2.7s2.8.9 3.5 2.7" />
      <path d="M15 9h4M15 12h4M15 15h2.5" />
    </svg>
  )
}

export function IconFolder(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4l2 2.5h9A1.5 1.5 0 0 1 21 9v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18Z" />
      <path d="M3 10.5h18" />
    </svg>
  )
}

export function IconLog(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M6 3h9l4 4v14H6z" />
      <path d="M15 3v4h4" />
      <path d="M9 11h7M9 14h7M9 17h4" />
    </svg>
  )
}

export function IconMail(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </svg>
  )
}

export function IconTerminal(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <rect x="3" y="4" width="18" height="16" rx="1.5" />
      <path d="m7 9 3.5 3L7 15" />
      <path d="M13 15.5h4" />
    </svg>
  )
}

export function IconSnake(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M5 18h8a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h9" />
      <circle cx="19" cy="6" r="0.5" fill="currentColor" />
      <circle cx="5" cy="18" r="1.6" />
    </svg>
  )
}

export function IconBall(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 8.2 8.6 10.7l1.3 4h4.2l1.3-4Z" />
      <path d="M12 3.5v4.7M8.6 10.7l-4.5-1.5M15.4 10.7l4.5-1.5M9.9 14.7l-2.7 3.8M14.1 14.7l2.7 3.8" />
    </svg>
  )
}

export function IconDoc(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M6 3h9l4 4v14H6z" />
      <path d="M15 3v4h4" />
      <path d="M9 13.5v4M9 13.5h1.6a1.3 1.3 0 0 1 0 2.6H9M13.5 17.5v-4h1a1.5 1.5 0 0 1 1.5 1.5v1a1.5 1.5 0 0 1-1.5 1.5ZM18 17.5v-4h2M18 15.5h1.6" />
    </svg>
  )
}

export function IconShield(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6Z" />
      <path d="m9 11.5 2 2 4-4.5" />
    </svg>
  )
}

export function IconLock(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <rect x="5" y="10" width="14" height="10" rx="1.5" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      <path d="M12 14v2.5" />
    </svg>
  )
}

export function IconGithub(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M15.5 21v-3.2c0-.9-.3-1.5-.7-1.9 2.5-.3 5.2-1.2 5.2-5.6 0-1.2-.4-2.2-1.1-3 .1-.3.5-1.5-.1-3 0 0-.9-.3-3.1 1.2a10.6 10.6 0 0 0-5.4 0C8.1 4 7.2 4.3 7.2 4.3c-.6 1.5-.2 2.7-.1 3-.7.8-1.1 1.8-1.1 3 0 4.4 2.7 5.3 5.2 5.6-.3.3-.6.8-.7 1.5a2.4 2.4 0 0 1-3.3-.9 2.4 2.4 0 0 0-1.7-1.2" />
      <path d="M8.5 21v-2.7" />
    </svg>
  )
}

export function IconSoundOn(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M4 9.5v5h3l4.5 4v-13L7 9.5Z" />
      <path d="M15 9.5a4 4 0 0 1 0 5M17.5 7a7.5 7.5 0 0 1 0 10" />
    </svg>
  )
}

export function IconSoundOff(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M4 9.5v5h3l4.5 4v-13L7 9.5Z" />
      <path d="m15.5 9.5 5 5M20.5 9.5l-5 5" />
    </svg>
  )
}

export function IconPower(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M12 3v8" />
      <path d="M6.3 7a8 8 0 1 0 11.4 0" />
    </svg>
  )
}

export function IconExternal(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M14 4h6v6" />
      <path d="M20 4 11 13" />
      <path d="M19 14v5a1.5 1.5 0 0 1-1.5 1.5h-12A1.5 1.5 0 0 1 4 19V6.5A1.5 1.5 0 0 1 5.5 5H10" />
    </svg>
  )
}

export function IconDownload(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M12 4v10M8 10.5l4 4 4-4" />
      <path d="M5 18.5h14" />
    </svg>
  )
}

export function IconPin(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M12 21s-6.5-5.4-6.5-10.2A6.5 6.5 0 0 1 12 4.5a6.5 6.5 0 0 1 6.5 6.3C18.5 15.6 12 21 12 21Z" />
      <circle cx="12" cy="10.8" r="2.2" />
    </svg>
  )
}
