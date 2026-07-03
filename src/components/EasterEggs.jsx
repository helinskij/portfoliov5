import { useEffect, useRef, useState } from 'react'
import { on, EV, toast } from '../os/events'
import { beep } from '../os/sound'

/* ---------- achievement toasts ---------- */
export function Toasts() {
  const [items, setItems] = useState([])
  useEffect(
    () =>
      on(EV.TOAST, (d) => {
        const id = Date.now() + Math.random()
        beep('open')
        setItems((t) => [...t, { id, ...d }])
        setTimeout(() => setItems((t) => t.filter((i) => i.id !== id)), 5000)
      }),
    [],
  )
  return (
    <div className="pointer-events-none fixed top-4 right-4 z-[8800] flex w-72 flex-col gap-2">
      {items.map((t) => (
        <div
          key={t.id}
          className="win-open border border-neon/60 bg-panel/95 p-3 backdrop-blur-md"
          style={{ boxShadow: 'var(--shadow-window)' }}
          role="status"
        >
          <p className="mb-0.5 font-display text-[10px] font-black tracking-[0.25em] text-neon">
            ⬢ {t.title}
          </p>
          <p className="font-mono text-[11px] leading-snug text-ink/85">{t.msg}</p>
        </div>
      ))}
    </div>
  )
}

/* ---------- konami code → cyberpsychosis ---------- */
const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

export function useKonami() {
  const [psycho, setPsycho] = useState(false)
  const idx = useRef(0)
  useEffect(() => {
    const trigger = () => {
      beep('gameover')
      toast('ACHIEVEMENT UNLOCKED', 'CYBERPSYCHOSIS — you found the konami code. MaxTac has been notified.')
      setPsycho(true)
      setTimeout(() => setPsycho(false), 6000)
    }
    const onKey = (e) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      idx.current = key === KONAMI[idx.current] ? idx.current + 1 : key === KONAMI[0] ? 1 : 0
      if (idx.current === KONAMI.length) {
        idx.current = 0
        trigger()
      }
    }
    window.addEventListener('keydown', onKey)
    const off = on(EV.CYBERPSYCHO, trigger)
    return () => {
      window.removeEventListener('keydown', onKey)
      off()
    }
  }, [])
  return psycho
}

/* ---------- matrix rain overlay ---------- */
const GLYPHS = 'アイウエオカキクケコサシスセソタチツテト0123456789$#@ｱｶｻﾀﾅﾊﾏﾔﾗﾜ'

export function MatrixRain() {
  const [active, setActive] = useState(false)
  const canvasRef = useRef(null)

  useEffect(() => on(EV.MATRIX, () => setActive((a) => !a)), [])

  useEffect(() => {
    if (!active) return
    const cvs = canvasRef.current
    const ctx = cvs.getContext('2d')
    cvs.width = window.innerWidth
    cvs.height = window.innerHeight
    const fontSize = 16
    const cols = Math.floor(cvs.width / fontSize)
    const drops = Array.from({ length: cols }, () => Math.random() * -60)
    let raf
    let last = 0
    const draw = (t) => {
      if (t - last > 50) {
        last = t
        ctx.fillStyle = 'rgba(5,6,10,0.12)'
        ctx.fillRect(0, 0, cvs.width, cvs.height)
        ctx.font = `${fontSize}px "VT323", monospace`
        drops.forEach((y, i) => {
          const glyph = GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          ctx.fillStyle = Math.random() > 0.9 ? '#ffe81f' : '#f5d90a'
          ctx.globalAlpha = Math.random() > 0.5 ? 0.9 : 0.6
          ctx.fillText(glyph, i * fontSize, y * fontSize)
          drops[i] = y * fontSize > cvs.height && Math.random() > 0.97 ? 0 : y + 1
        })
        ctx.globalAlpha = 1
      }
      raf = requestAnimationFrame(draw)
    }
    ctx.fillStyle = '#05060a'
    ctx.fillRect(0, 0, cvs.width, cvs.height)
    raf = requestAnimationFrame(draw)
    const onKey = (e) => e.key === 'Escape' && setActive(false)
    window.addEventListener('keydown', onKey)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('keydown', onKey)
    }
  }, [active])

  if (!active) return null
  return (
    <button
      className="fixed inset-0 z-[8900] block h-full w-full cursor-pointer border-0 bg-abyss p-0"
      onClick={() => setActive(false)}
      aria-label="Exit matrix rain (or press Escape)"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
      <span className="absolute bottom-16 left-1/2 -translate-x-1/2 font-crt text-lg text-neon/70">
        [ click or ESC to jack out ]
      </span>
    </button>
  )
}

/* ---------- yellow screen of death ---------- */
export function BSOD({ onReboot }) {
  useEffect(() => {
    beep('error')
    const onAny = () => onReboot()
    const t = setTimeout(() => {
      window.addEventListener('keydown', onAny)
      window.addEventListener('pointerdown', onAny)
    }, 1200)
    return () => {
      clearTimeout(t)
      window.removeEventListener('keydown', onAny)
      window.removeEventListener('pointerdown', onAny)
    }
  }, [onReboot])

  return (
    <div className="fixed inset-0 z-[9600] flex flex-col items-start justify-center bg-neon px-8 font-mono text-abyss sm:px-24">
      <p className="mb-6 font-display text-7xl font-black">:(</p>
      <p className="mb-3 max-w-xl text-sm leading-relaxed font-bold sm:text-base">
        JAKUB_OS ran into a problem because someone typed a forbidden command. All systems flatlined.
      </p>
      <p className="mb-8 text-xs opacity-80">
        STOP CODE: RM_RF_DETECTED_0x2077 · relax — nothing was actually deleted. probably.
      </p>
      <div className="mb-8 h-2 w-56 border border-abyss/40">
        <div className="h-full bg-abyss" style={{ animation: 'boot-bar 1.2s linear both' }} />
      </div>
      <p className="text-xs font-bold tracking-widest uppercase">
        press any key to reboot the system
      </p>
    </div>
  )
}
