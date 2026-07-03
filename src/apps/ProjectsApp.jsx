import { useState } from 'react'
import { PROJECTS } from '../data/content'
import { IconExternal } from '../os/Icons'
import { beep } from '../os/sound'

const FILTERS = ['ALL', 'JavaScript', 'Python', 'Java', 'React']

export default function ProjectsApp() {
  const [filter, setFilter] = useState('ALL')
  const shown = PROJECTS.filter((p) => filter === 'ALL' || p.tech.includes(filter))

  return (
    <div className="p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap gap-1.5">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => {
              beep('click')
              setFilter(f)
            }}
            className={`cursor-pointer border px-2.5 py-1 font-mono text-[11px] tracking-wider transition-colors duration-150 ${
              filter === f
                ? 'border-neon bg-neon/10 text-neon'
                : 'border-line text-muted hover:border-line-bright hover:text-ink'
            }`}
            aria-pressed={filter === f}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {shown.map((p, i) => (
          <article
            key={p.name}
            className="group relative flex flex-col border border-line bg-surface p-4 transition-all duration-200 hover:border-neon/50 hover:bg-raised"
            style={{ animation: `win-open 0.3s ${i * 0.05}s both` }}
          >
            <div className="mb-2 flex items-start justify-between gap-2">
              <h3 className="font-display text-[13px] font-bold tracking-wide text-ink transition-colors duration-200 group-hover:text-neon">
                {p.name}
              </h3>
              <span
                className={`shrink-0 border px-1.5 py-px font-mono text-[9px] tracking-[0.2em] ${
                  p.status === 'LIVE' ? 'border-neon/50 text-neon' : 'border-cyan/40 text-cyan'
                }`}
              >
                {p.status}
              </span>
            </div>
            <p className="mb-3 grow text-xs leading-relaxed text-muted">{p.desc}</p>
            <div className="flex items-end justify-between gap-2">
              <div className="flex flex-wrap gap-1">
                {p.tech.map((t) => (
                  <span key={t} className="bg-abyss px-1.5 py-0.5 font-mono text-[10px] text-dim">
                    {t}
                  </span>
                ))}
              </div>
              {p.link && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => beep('click')}
                  className="flex shrink-0 cursor-pointer items-center gap-1 font-mono text-[11px] text-cyan opacity-70 transition-opacity duration-150 hover:opacity-100"
                  aria-label={`Open ${p.name} (new tab)`}
                >
                  OPEN <IconExternal className="h-3 w-3" />
                </a>
              )}
            </div>
            {/* corner accent */}
            <span className="pointer-events-none absolute top-0 right-0 h-3 w-3 border-t border-r border-neon/0 transition-colors duration-200 group-hover:border-neon/70" />
            <span className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b border-l border-neon/0 transition-colors duration-200 group-hover:border-neon/70" />
          </article>
        ))}
      </div>
      {shown.length === 0 && (
        <p className="py-10 text-center font-mono text-xs text-dim">// no projects match this filter</p>
      )}
    </div>
  )
}
