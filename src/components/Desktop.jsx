import { useEffect, useState } from 'react'
import { useWindows } from '../os/WindowManager'
import { PERSONAL } from '../data/content'
import { beep } from '../os/sound'
import useIsMobile from '../os/useIsMobile'
import CityBackground from './CityBackground'
import Window from './Window'
import Taskbar from './Taskbar'
import { Toasts, MatrixRain, useKonami } from './EasterEggs'

const ACCENTS = {
  neon: 'text-neon',
  cyan: 'text-cyan',
  magenta: 'text-magenta',
}

function DesktopIcon({ appId, def, style }) {
  const { open } = useWindows()
  const Icon = def.icon
  return (
    <button
      onDoubleClick={() => open(appId)}
      onClick={(e) => {
        // detail 0 = keyboard/assistive tech, 1 = single click; skip >=2 so
        // onDoubleClick doesn't open twice. Double-click kept for OS feel.
        if (e.detail <= 1) {
          beep('hover')
          setTimeout(() => open(appId), 180)
        }
      }}
      onMouseEnter={() => beep('hover')}
      className="desk-icon group flex w-24 cursor-pointer flex-col items-center gap-1.5 p-2 focus-visible:outline-2"
      style={style}
      aria-label={`Open ${def.title}`}
    >
      <span className={`desk-icon-glyph relative grid h-14 w-14 place-items-center border border-line bg-surface/70 backdrop-blur-sm transition-colors duration-200 group-hover:border-current ${ACCENTS[def.desktop.accent]}`}>
        <Icon className="h-7 w-7" />
        <span className="absolute top-0 left-0 h-1.5 w-1.5 border-t border-l border-current opacity-60" />
        <span className="absolute right-0 bottom-0 h-1.5 w-1.5 border-r border-b border-current opacity-60" />
      </span>
      <span className="bg-abyss/70 px-1.5 py-0.5 font-mono text-[10px] tracking-wide whitespace-nowrap text-ink/90 group-hover:text-neon">
        {def.title}
      </span>
    </button>
  )
}

function HeroPlate() {
  const { open } = useWindows()
  return (
    <div className="pointer-events-none absolute inset-x-0 top-[16%] flex flex-col items-center px-4 text-center md:top-[20%]">
      <p className="mb-2 font-mono text-[10px] tracking-[0.5em] text-cyan/80 uppercase sm:text-xs">
        // KROSNO ▸ NIGHT CITY UPLINK ESTABLISHED
      </p>
      <h1
        className="glitch neon-text max-w-full font-display font-black tracking-[0.08em] uppercase select-none"
        style={{ fontSize: 'clamp(1.6rem, 6.5vw, 4.5rem)' }}
        data-text="JAKUB HELINSKI"
      >
        JAKUB HELINSKI
      </h1>
      <p className="mt-3 font-mono text-xs tracking-[0.35em] text-ink/80 uppercase sm:text-sm">
        CS STUDENT <span className="text-neon">/</span> HELP DESK TECH{' '}
        <span className="text-neon">/</span> ASPIRING CYBERSEC SPECIALIST
      </p>
      <button
        onClick={() => open('projects')}
        className="pointer-events-auto mt-6 cursor-pointer border border-neon/60 bg-abyss/60 px-6 py-2.5 font-display text-[11px] font-bold tracking-[0.35em] text-neon backdrop-blur-sm transition-all duration-200 hover:bg-neon hover:text-abyss"
        style={{ boxShadow: '0 0 18px rgba(245,217,10,0.2)' }}
      >
        ▸ ENTER THE GRID
      </button>
      <p
        className="mt-4 hidden font-mono text-xs text-ink/60 md:block"
        style={{ textShadow: '0 1px 6px rgba(5,6,10,0.95), 0 0 14px rgba(5,6,10,0.8)' }}
      >
        the files scattered around this desktop are the navigation — click one, or try terminal.exe
      </p>
    </div>
  )
}

function ContextMenu({ menu, onClose }) {
  const { open } = useWindows()
  if (!menu) return null
  const items = [
    { label: 'open terminal.exe', act: () => open('terminal') },
    { label: 'open about.exe', act: () => open('about') },
    { label: 'view privacy.txt', act: () => open('privacy') },
    { label: 'github/helinskij ↗', act: () => window.open(PERSONAL.github, '_blank', 'noopener') },
  ]
  return (
    <div
      className="win-open fixed z-[8000] w-52 border border-neon/40 bg-panel/95 py-1 backdrop-blur-sm"
      style={{ left: Math.min(menu.x, window.innerWidth - 220), top: Math.min(menu.y, window.innerHeight - 200), boxShadow: 'var(--shadow-window)' }}
    >
      {items.map((it) => (
        <button
          key={it.label}
          onClick={() => {
            beep('click')
            it.act()
            onClose()
          }}
          className="block w-full cursor-pointer px-3 py-1.5 text-left font-mono text-xs text-ink/85 transition-colors duration-100 hover:bg-neon/10 hover:text-neon"
        >
          {it.label}
        </button>
      ))}
    </div>
  )
}

export default function Desktop() {
  const { windows, registry, topWindowId, close } = useWindows()
  const isMobile = useIsMobile()
  const [menu, setMenu] = useState(null)
  const psycho = useKonami()

  // Esc closes focused window
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenu(null)
        if (topWindowId) close(topWindowId)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [topWindowId, close])

  const icons = Object.entries(registry).filter(([, def]) => def.desktop)

  return (
    <div
      className={`flicker-in relative h-full w-full overflow-hidden ${psycho ? 'cyberpsycho' : ''}`}
      onContextMenu={(e) => {
        e.preventDefault()
        beep('click')
        setMenu({ x: e.clientX, y: e.clientY })
      }}
      onClick={() => setMenu(null)}
    >
      <CityBackground />
      <HeroPlate />

      {/* desktop icons — scattered columns on desktop, grid on mobile */}
      {isMobile ? (
        <div className="absolute inset-x-0 bottom-16 grid grid-cols-4 justify-items-center gap-y-3 px-2 pb-2">
          {icons.map(([id, def]) => (
            <DesktopIcon key={id} appId={id} def={def} />
          ))}
        </div>
      ) : (
        icons.map(([id, def], i) => (
          <div
            key={id}
            className="absolute"
            style={{
              left: `${def.desktop.x}%`,
              top: `${def.desktop.y}%`,
              transform: def.desktop.x > 50 ? 'translateX(-100%)' : undefined,
              animation: `win-open 0.4s ${0.15 + i * 0.07}s both`,
            }}
          >
            <DesktopIcon appId={id} def={def} />
          </div>
        ))
      )}

      {/* windows */}
      {windows.map((w) => (
        <Window key={w.id} win={w} />
      ))}

      <ContextMenu menu={menu} onClose={() => setMenu(null)} />
      <Taskbar />
      <Toasts />
      <MatrixRain />
    </div>
  )
}
