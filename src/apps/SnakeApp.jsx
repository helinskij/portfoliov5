import { useEffect, useRef, useState } from 'react'
import { beep } from '../os/sound'
import { emit, EV, toast } from '../os/events'
import { store } from '../os/storage'

// Web remake of Jakub's Python snake_game — canvas, keyboard + touch.
const COLS = 22
const ROWS = 18
const TICK_START = 140

// The standing record, set by the sysadmin himself. Beat it and the grid
// will remember you.
const GRID_RECORD = { holder: 'kubah', score: 250 }

export default function SnakeApp({ focused }) {
  const canvasRef = useRef(null)
  const [state, setState] = useState('ready') // ready | playing | over
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(() => Number(store.get('jos-snake-best') || 0))
  const [champion, setChampion] = useState(() => store.get('jos-grid-champion') === '1')
  const gameRef = useRef(null)

  const claimRecord = () => {
    store.set('jos-grid-champion', '1')
    setChampion(true)
    beep('gameover')
    toast(
      'GRID RECORD SHATTERED',
      `You beat ${GRID_RECORD.holder}'s record of ${GRID_RECORD.score}. The grid belongs to you now, legend.`,
    )
    emit(EV.CYBERPSYCHO)
  }

  const start = () => {
    beep('open')
    setScore(0)
    gameRef.current = {
      snake: [
        { x: 6, y: 9 },
        { x: 5, y: 9 },
        { x: 4, y: 9 },
      ],
      dir: { x: 1, y: 0 },
      nextDir: { x: 1, y: 0 },
      food: { x: 14, y: 9 },
      tick: TICK_START,
      score: 0,
    }
    setState('playing')
  }

  // input
  useEffect(() => {
    const onKey = (e) => {
      if (!focused) return
      const g = gameRef.current
      const dirs = {
        ArrowUp: { x: 0, y: -1 }, w: { x: 0, y: -1 }, W: { x: 0, y: -1 },
        ArrowDown: { x: 0, y: 1 }, s: { x: 0, y: 1 }, S: { x: 0, y: 1 },
        ArrowLeft: { x: -1, y: 0 }, a: { x: -1, y: 0 }, A: { x: -1, y: 0 },
        ArrowRight: { x: 1, y: 0 }, d: { x: 1, y: 0 }, D: { x: 1, y: 0 },
      }
      const d = dirs[e.key]
      if (d) {
        e.preventDefault()
        if (state !== 'playing') return
        if (g && (d.x !== -g.dir.x || d.y !== -g.dir.y)) g.nextDir = d
      } else if ((e.key === ' ' || e.key === 'Enter') && state !== 'playing') {
        e.preventDefault()
        start()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, focused])

  // game loop
  useEffect(() => {
    if (state !== 'playing') return
    let raf
    let last = 0
    const loop = (t) => {
      const g = gameRef.current
      if (t - last >= g.tick) {
        last = t
        g.dir = g.nextDir
        const head = { x: g.snake[0].x + g.dir.x, y: g.snake[0].y + g.dir.y }
        const hitWall = head.x < 0 || head.y < 0 || head.x >= COLS || head.y >= ROWS
        const hitSelf = g.snake.some((s) => s.x === head.x && s.y === head.y)
        if (hitWall || hitSelf) {
          beep('gameover')
          setState('over')
          setBest((b) => {
            const nb = Math.max(b, g.score)
            store.set('jos-snake-best', String(nb))
            return nb
          })
          return
        }
        g.snake.unshift(head)
        if (head.x === g.food.x && head.y === g.food.y) {
          beep('eat')
          g.score += 10
          g.tick = Math.max(65, g.tick - 3)
          setScore(g.score)
          if (g.score > GRID_RECORD.score && store.get('jos-grid-champion') !== '1') {
            claimRecord()
          }
          do {
            g.food = { x: Math.floor(Math.random() * COLS), y: Math.floor(Math.random() * ROWS) }
          } while (g.snake.some((s) => s.x === g.food.x && s.y === g.food.y))
        } else {
          g.snake.pop()
        }
        draw()
      }
      raf = requestAnimationFrame(loop)
    }
    const draw = () => {
      const cvs = canvasRef.current
      if (!cvs) return
      const ctx = cvs.getContext('2d')
      const cw = cvs.width / COLS
      const ch = cvs.height / ROWS
      ctx.fillStyle = '#07080c'
      ctx.fillRect(0, 0, cvs.width, cvs.height)
      // grid
      ctx.strokeStyle = 'rgba(35,42,58,0.5)'
      ctx.lineWidth = 1
      for (let x = 1; x < COLS; x++) {
        ctx.beginPath(); ctx.moveTo(x * cw, 0); ctx.lineTo(x * cw, cvs.height); ctx.stroke()
      }
      for (let y = 1; y < ROWS; y++) {
        ctx.beginPath(); ctx.moveTo(0, y * ch); ctx.lineTo(cvs.width, y * ch); ctx.stroke()
      }
      const g = gameRef.current
      // food
      ctx.fillStyle = '#ff2a6d'
      ctx.shadowColor = '#ff2a6d'
      ctx.shadowBlur = 12
      ctx.fillRect(g.food.x * cw + 3, g.food.y * ch + 3, cw - 6, ch - 6)
      // snake
      g.snake.forEach((s, i) => {
        ctx.fillStyle = i === 0 ? '#ffe81f' : '#f5d90a'
        ctx.shadowColor = '#f5d90a'
        ctx.shadowBlur = i === 0 ? 14 : 6
        ctx.fillRect(s.x * cw + 1.5, s.y * ch + 1.5, cw - 3, ch - 3)
      })
      ctx.shadowBlur = 0
    }
    draw()
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [state])

  // touch swipe
  const touchRef = useRef(null)
  const onTouchStart = (e) => {
    touchRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
  }
  const onTouchEnd = (e) => {
    const t0 = touchRef.current
    if (!t0 || !gameRef.current) return
    const dx = e.changedTouches[0].clientX - t0.x
    const dy = e.changedTouches[0].clientY - t0.y
    if (Math.abs(dx) + Math.abs(dy) < 24) return
    const g = gameRef.current
    const d = Math.abs(dx) > Math.abs(dy) ? { x: Math.sign(dx), y: 0 } : { x: 0, y: Math.sign(dy) }
    if (d.x !== -g.dir.x || d.y !== -g.dir.y) g.nextDir = d
  }

  return (
    <div className="flex h-full flex-col items-center bg-abyss p-4">
      <div className="mb-3 flex w-full max-w-[440px] items-center justify-between font-mono text-xs">
        <span className="text-muted">SCORE <span className="neon-text font-bold">{String(score).padStart(4, '0')}</span></span>
        <span className="font-display text-[11px] font-bold tracking-[0.3em] text-neon">SNAKE.EXE</span>
        <span className="text-muted">BEST <span className="cyan-text font-bold">{String(best).padStart(4, '0')}</span></span>
      </div>
      <div className="relative w-full max-w-[440px]" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <canvas
          ref={canvasRef}
          width={440}
          height={360}
          className="w-full border border-neon/40"
          style={{ boxShadow: '0 0 20px rgba(245,217,10,0.15), inset 0 0 40px rgba(0,0,0,0.6)', imageRendering: 'pixelated' }}
        />
        {state !== 'playing' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-abyss/85">
            {state === 'over' && (
              <>
                <p className="glitch font-display text-xl font-black tracking-widest text-magenta" data-text="FLATLINED">FLATLINED</p>
                <p className="font-mono text-xs text-muted">final score: {score}</p>
              </>
            )}
            {state === 'ready' && (
              <p className="font-mono text-xs leading-relaxed text-muted">
                Remake of my Python snake_game.<br />Arrows / WASD / swipe to steer.<br />
                <span className={champion ? 'neon-text' : 'text-magenta'}>
                  {champion
                    ? 'GRID RECORD HOLDER: YOU'
                    : `GRID RECORD: ${GRID_RECORD.score} — held by ${GRID_RECORD.holder}`}
                </span>
              </p>
            )}
            <button
              onClick={start}
              className="cursor-pointer border border-neon bg-neon/10 px-5 py-2 font-display text-xs font-bold tracking-[0.3em] text-neon transition-all duration-200 hover:bg-neon hover:text-abyss"
            >
              {state === 'over' ? '▸ JACK BACK IN' : '▸ START'}
            </button>
          </div>
        )}
      </div>
      <p className="mt-3 font-mono text-[10px] text-dim">
        arrows / WASD · swipe on mobile · space to restart ·{' '}
        {champion ? (
          <span className="text-neon">grid record: YOU ⬢</span>
        ) : (
          <span>grid record: {GRID_RECORD.score} ({GRID_RECORD.holder})</span>
        )}
      </p>
    </div>
  )
}
