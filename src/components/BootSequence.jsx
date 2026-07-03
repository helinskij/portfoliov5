import { useEffect, useRef, useState } from 'react'
import { beep } from '../os/sound'

const BOOT_LINES = [
  { t: 'JAKUB_OS BIOS v5.0.2077 — NIGHT CITY BUILD', d: 120 },
  { t: 'Copyright (c) Jakub Helinski, Krosno_PL', d: 60 },
  { t: '', d: 40 },
  { t: 'CPU ......... NEURAL-CORE JH-9000 @ 4.77 THz', d: 70 },
  { t: 'MEM ......... 640K RAM (ought to be enough for anybody)', d: 70 },
  { t: 'GPU ......... RAYFIELD EXCALIBUR // yellow phosphor mode', d: 70 },
  { t: '', d: 30 },
  { t: 'Mounting /dev/portfolio ................ OK', d: 90 },
  { t: 'Loading kernel modules: skills.ko projects.ko ... OK', d: 90 },
  { t: 'Starting daemon: helpdesk.service ...... [ACTIVE]', d: 80 },
  { t: 'Starting daemon: tryhackme.service ..... [TOP 8%]', d: 80 },
  { t: 'Scanning for threats ................... 0 FOUND', d: 100 },
  { t: 'Establishing uplink to KROSNO_NET ...... CONNECTED', d: 110 },
  { t: '', d: 40 },
  { t: '> USER DETECTED. WELCOME, VISITOR.', d: 160, accent: true },
  { t: '> LAUNCHING DESKTOP ENVIRONMENT...', d: 200, accent: true },
]

export default function BootSequence({ onDone }) {
  const [lines, setLines] = useState([])
  const [progress, setProgress] = useState(0)
  const [glitching, setGlitching] = useState(false)
  const doneRef = useRef(false)

  const finish = () => {
    if (doneRef.current) return
    doneRef.current = true
    setGlitching(true)
    setTimeout(onDone, 450)
  }

  useEffect(() => {
    beep('boot')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const t = setTimeout(finish, 400)
      return () => clearTimeout(t)
    }
    setLines([])
    let i = 0
    let cancelled = false
    const timers = []
    const next = () => {
      if (cancelled || doneRef.current) return
      if (i >= BOOT_LINES.length) {
        timers.push(setTimeout(finish, 500))
        return
      }
      const line = BOOT_LINES[i]
      setLines((prev) => [...prev, line])
      setProgress(Math.round(((i + 1) / BOOT_LINES.length) * 100))
      if (line.t) beep('key')
      i++
      timers.push(setTimeout(next, line.d))
    }
    next()
    const onKey = (e) => {
      if (e.key === 'Enter' || e.key === 'Escape' || e.key === ' ') finish()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      cancelled = true
      timers.forEach(clearTimeout)
      window.removeEventListener('keydown', onKey)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      className={`fixed inset-0 z-[9500] flex flex-col bg-abyss px-5 py-6 sm:px-10 sm:py-10 ${glitching ? 'flicker-in' : ''}`}
      style={glitching ? { filter: 'contrast(1.6) brightness(1.4)', opacity: 0.4 } : undefined}
    >
      <div className="boot-sweep" />
      <div className="grow overflow-hidden font-crt text-base leading-relaxed sm:text-xl" aria-live="polite">
        {lines.map((l, i) => (
          <p key={i} className={l.accent ? 'neon-text' : 'text-[#9aa3b8]'}>
            {l.t || ' '}
          </p>
        ))}
        <span className="blink neon-text">▊</span>
      </div>

      <div className="mt-6 shrink-0">
        <div className="mb-2 flex items-center justify-between font-crt text-sm text-muted sm:text-lg">
          <span>LOADING JAKUB_OS</span>
          <span className="neon-text">{progress}%</span>
        </div>
        <div className="h-3 border border-line bg-surface">
          <div
            className="h-full bg-neon transition-[width] duration-150"
            style={{ width: `${progress}%`, boxShadow: '0 0 12px rgba(245,217,10,0.6)' }}
          />
        </div>
        <div className="mt-4 flex justify-center">
          <button
            onClick={finish}
            className="cursor-pointer border border-line px-5 py-2 font-mono text-xs tracking-[0.25em] text-muted transition-colors duration-200 hover:border-neon hover:text-neon"
          >
            [ SKIP BOOT — ENTER ]
          </button>
        </div>
      </div>
    </div>
  )
}
