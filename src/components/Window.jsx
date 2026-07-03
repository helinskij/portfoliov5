import { useRef } from 'react'
import { useWindows } from '../os/WindowManager'
import useIsMobile from '../os/useIsMobile'

const TASKBAR_H = 48

export default function Window({ win }) {
  const { registry, close, focus, minimize, toggleMax, move, topWindowId } = useWindows()
  const isMobile = useIsMobile()
  const def = registry[win.appId]
  const dragRef = useRef(null)
  const focused = topWindowId === win.id

  const onTitlePointerDown = (e) => {
    if (isMobile || win.maximized) return
    if (e.target.closest('button')) return
    e.preventDefault()
    focus(win.id)
    const startX = e.clientX
    const startY = e.clientY
    const origX = win.x
    const origY = win.y
    let moved = false
    const onMove = (ev) => {
      const dx = ev.clientX - startX
      const dy = ev.clientY - startY
      if (!moved && Math.abs(dx) + Math.abs(dy) < 3) return
      moved = true
      const x = Math.min(Math.max(origX + dx, -win.w + 80), window.innerWidth - 80)
      const y = Math.min(Math.max(origY + dy, 0), window.innerHeight - TASKBAR_H - 36)
      move(win.id, x, y)
    }
    const onUp = () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  if (win.minimized) return null

  const full = isMobile || win.maximized
  const style = full
    ? { inset: `0 0 ${TASKBAR_H}px 0`, zIndex: win.z }
    : { left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z }

  const Content = def.component

  return (
    <section
      className={`absolute flex flex-col overflow-hidden border bg-panel/95 backdrop-blur-sm ${
        win.closing ? 'win-close' : 'win-open'
      } ${focused ? 'border-neon/60' : 'border-line'}`}
      style={{
        ...style,
        boxShadow: focused
          ? 'var(--shadow-window)'
          : '0 12px 40px rgba(0,0,0,0.55)',
      }}
      role="dialog"
      aria-label={def.title}
      onPointerDown={() => focus(win.id)}
    >
      {/* title bar */}
      <header
        ref={dragRef}
        onPointerDown={onTitlePointerDown}
        onDoubleClick={() => !isMobile && toggleMax(win.id)}
        className={`flex h-9 shrink-0 items-center gap-2 border-b px-3 select-none ${
          focused ? 'border-neon/40 bg-raised' : 'border-line bg-surface'
        } ${!isMobile && !win.maximized ? 'cursor-grab active:cursor-grabbing' : ''}`}
      >
        <span className={`h-2 w-2 shrink-0 ${focused ? 'bg-neon' : 'bg-dim'}`} style={focused ? { boxShadow: '0 0 6px rgba(245,217,10,0.8)' } : undefined} />
        <h2 className={`grow truncate font-mono text-[11px] font-bold tracking-[0.2em] uppercase ${focused ? 'text-neon' : 'text-muted'}`}>
          {def.title}
        </h2>
        <div className="flex items-center gap-1">
          <button
            onClick={() => minimize(win.id)}
            aria-label={`Minimize ${def.title}`}
            className="grid h-7 w-7 cursor-pointer place-items-center text-muted transition-colors duration-150 hover:bg-line/60 hover:text-ink"
          >
            <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 9h8" /></svg>
          </button>
          {!isMobile && (
            <button
              onClick={() => toggleMax(win.id)}
              aria-label={win.maximized ? `Restore ${def.title}` : `Maximize ${def.title}`}
              className="grid h-7 w-7 cursor-pointer place-items-center text-muted transition-colors duration-150 hover:bg-line/60 hover:text-ink"
            >
              <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2.5" y="2.5" width="7" height="7" /></svg>
            </button>
          )}
          <button
            onClick={() => close(win.id)}
            aria-label={`Close ${def.title}`}
            className="grid h-7 w-7 cursor-pointer place-items-center text-muted transition-colors duration-150 hover:bg-magenta/25 hover:text-magenta"
          >
            <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m2.5 2.5 7 7m0-7-7 7" /></svg>
          </button>
        </div>
      </header>

      {/* content */}
      <div className="min-h-0 grow overflow-y-auto overscroll-contain">
        <Content windowId={win.id} focused={focused} />
      </div>
    </section>
  )
}
