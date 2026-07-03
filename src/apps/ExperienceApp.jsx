import { EXPERIENCE } from '../data/content'

export default function ExperienceApp() {
  return (
    <div className="p-5 sm:p-6">
      <p className="mb-5 font-mono text-[11px] tracking-[0.25em] text-dim uppercase">
        $ cat /var/log/career.log — {EXPERIENCE.length} entries
      </p>
      <ol className="relative ml-2 border-l border-line pl-6">
        {EXPERIENCE.map((job, i) => (
          <li key={i} className="relative mb-8 last:mb-0" style={{ animation: `win-open 0.35s ${i * 0.09}s both` }}>
            <span
              className={`absolute top-1 -left-[31px] h-2.5 w-2.5 rotate-45 ${job.current ? 'bg-neon' : 'border border-line-bright bg-panel'}`}
              style={job.current ? { boxShadow: '0 0 8px rgba(245,217,10,0.8)' } : undefined}
            />
            <div className="mb-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="font-display text-sm font-bold tracking-wide text-ink">{job.title}</h3>
              {job.current && (
                <span className="soft-pulse border border-neon/50 px-1.5 py-px font-mono text-[10px] tracking-widest text-neon">
                  ACTIVE
                </span>
              )}
            </div>
            <p className="font-mono text-xs text-cyan/90">{job.org}</p>
            <p className="mb-2 font-mono text-[11px] text-dim">
              {job.place} · {job.period}
            </p>
            <ul className="mb-3 space-y-1">
              {job.bullets.map((b, j) => (
                <li key={j} className="flex items-start gap-2 text-xs leading-relaxed text-ink/85">
                  <span className="mt-0.5 shrink-0 text-neon">›</span> {b}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-1.5">
              {job.tags.map((t) => (
                <span key={t} className="border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted">
                  {t}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
