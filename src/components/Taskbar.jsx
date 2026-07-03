import { useEffect, useRef, useState } from 'react'
import { useWindows } from '../os/WindowManager'
import { isSoundEnabled, setSoundEnabled, beep } from '../os/sound'
import { toast } from '../os/events'
import { IconSoundOn, IconSoundOff, IconGithub } from '../os/Icons'
import { PERSONAL } from '../data/content'

function Clock() {
  const [now, setNow] = useState(new Date())
  const [warped, setWarped] = useState(false)
  const clicks = useRef(0)
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  const poke = () => {
    beep('click')
    clicks.current += 1
    if (clicks.current === 5) {
      clicks.current = 0
      beep('gameover')
      toast('TEMPORAL ANOMALY', 'Clock desynchronized — welcome to 2077. Reality will resync shortly.')
      setWarped(true)
      setTimeout(() => setWarped(false), 10000)
    }
  }
  const pad = (n) => String(n).padStart(2, '0')
  return (
    <button
      onClick={poke}
      aria-label="System clock"
      className={`hidden cursor-pointer flex-col items-end leading-tight sm:flex ${warped ? 'glitch' : ''}`}
    >
      <span className={`font-mono text-xs font-bold ${warped ? 'text-magenta' : 'text-neon'}`} style={{ fontVariantNumeric: 'tabular-nums' }}>
        {pad(now.getHours())}:{pad(now.getMinutes())}:{pad(now.getSeconds())}
      </span>
      <span className="font-mono text-[10px] font-medium text-ink/75">
        {warped ? 2077 : now.getFullYear()}.{pad(now.getMonth() + 1)}.{pad(now.getDate())}{' '}
        <span className="text-cyan/80">// NC-TIME</span>
      </span>
    </button>
  )
}

function StartMenu({ onClose }) {
  const { open, registry } = useWindows()
  const ref = useRef(null)
  useEffect(() => {
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose()
    }
    window.addEventListener('pointerdown', onDown)
    return () => window.removeEventListener('pointerdown', onDown)
  }, [onClose])

  return (
    <div
      ref={ref}
      className="win-open absolute bottom-12 left-2 z-[8500] w-64 border border-neon/40 bg-panel/95 backdrop-blur-md"
      style={{ boxShadow: 'var(--shadow-window)' }}
      role="menu"
    >
      <div className="border-b border-line bg-surface px-4 py-3">
        <p className="font-display text-xs font-black tracking-[0.3em] text-neon">JAKUB_OS</p>
        <p className="mt-0.5 font-mono text-[10px] text-dim">v5.0 // night city build</p>
      </div>
      <div className="py-1">
        {Object.entries(registry).map(([id, def]) => {
          const Icon = def.icon
          return (
            <button
              key={id}
              role="menuitem"
              onClick={() => {
                open(id)
                onClose()
              }}
              className="flex w-full cursor-pointer items-center gap-3 px-4 py-2 font-mono text-xs text-ink/85 transition-colors duration-100 hover:bg-neon/10 hover:text-neon"
            >
              <Icon className="h-4 w-4 shrink-0 opacity-80" />
              {def.title}
            </button>
          )
        })}
      </div>
      <div className="border-t border-line py-1">
        <a
          href={PERSONAL.github}
          target="_blank"
          rel="noopener noreferrer"
          role="menuitem"
          onClick={() => {
            beep('click')
            onClose()
          }}
          className="flex w-full cursor-pointer items-center gap-3 px-4 py-2 font-mono text-xs text-cyan/90 transition-colors duration-100 hover:bg-cyan/10 hover:text-cyan"
        >
          <IconGithub className="h-4 w-4 shrink-0" />
          github/helinskij ↗
        </a>
      </div>
    </div>
  )
}

export default function Taskbar() {
  const { windows, registry, restore, minimize, focus, topWindowId } = useWindows()
  const [startOpen, setStartOpen] = useState(false)
  const [sound, setSound] = useState(isSoundEnabled)

  const toggleSound = () => {
    const next = !sound
    setSound(next)
    setSoundEnabled(next)
  }

  return (
    <>
      {startOpen && <StartMenu onClose={() => setStartOpen(false)} />}
      <nav
        className="absolute inset-x-0 bottom-0 z-[8400] flex h-12 items-center gap-2 border-t border-neon/25 bg-abyss/90 px-2 backdrop-blur-md"
        aria-label="Taskbar"
      >
        {/* start */}
        <button
          onClick={() => {
            beep('click')
            setStartOpen((s) => !s)
          }}
          aria-expanded={startOpen}
          aria-haspopup="menu"
          className={`flex h-9 shrink-0 cursor-pointer items-center gap-2 border px-3 font-display text-xs font-black tracking-widest transition-colors duration-150 ${
            startOpen
              ? 'border-neon bg-neon text-abyss'
              : 'border-neon/50 text-neon hover:bg-neon/15'
          }`}
        >
          <span className="text-sm leading-none">▲</span> START
        </button>

        {/* running windows */}
        <div className="flex min-w-0 grow items-center gap-1.5 overflow-x-auto">
          {windows.map((w) => {
            const def = registry[w.appId]
            const Icon = def.icon
            const active = topWindowId === w.id && !w.minimized
            return (
              <button
                key={w.id}
                onClick={() => {
                  beep('click')
                  if (w.minimized) restore(w.id)
                  else if (active) minimize(w.id)
                  else focus(w.id)
                }}
                className={`flex h-9 shrink-0 cursor-pointer items-center gap-2 border-b-2 px-3 font-mono text-[11px] transition-colors duration-150 ${
                  active
                    ? 'border-neon bg-raised text-neon'
                    : w.minimized
                      ? 'border-transparent text-dim hover:text-muted'
                      : 'border-line-bright bg-surface text-ink/80 hover:text-ink'
                }`}
                aria-label={`${w.minimized ? 'Restore' : active ? 'Minimize' : 'Focus'} ${def.title}`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden max-w-28 truncate sm:inline">{def.title}</span>
              </button>
            )
          })}
        </div>

        {/* status cluster */}
        <div className="flex shrink-0 items-center gap-3 pr-1">
          <button
            onClick={toggleSound}
            aria-label={sound ? 'Disable sound effects' : 'Enable sound effects'}
            aria-pressed={sound}
            title={sound ? 'Sound: ON' : 'Sound: OFF'}
            className={`grid h-8 w-8 cursor-pointer place-items-center border transition-colors duration-150 ${
              sound ? 'border-neon/60 text-neon' : 'border-line-bright text-ink/70 hover:border-neon/50 hover:text-neon'
            }`}
          >
            {sound ? <IconSoundOn className="h-4 w-4" /> : <IconSoundOff className="h-4 w-4" />}
          </button>
          <span className="soft-pulse hidden h-2 w-2 rounded-full bg-neon lg:block" style={{ boxShadow: '0 0 8px rgba(245,217,10,0.9)' }} title="uplink active" />
          <Clock />
        </div>
      </nav>
    </>
  )
}
