import { PERSONAL, SKILLS, EDUCATION } from '../data/content'
import { IconPin, IconShield } from '../os/Icons'

function SkillBar({ name, pct, delay }) {
  return (
    <div className="mb-2.5">
      <div className="mb-1 flex justify-between font-mono text-[11px] tracking-wider">
        <span className="text-ink">{name}</span>
        <span className="text-dim">{pct}%</span>
      </div>
      <div className="h-1.5 bg-surface">
        <div
          className="h-full bg-neon"
          style={{
            width: `${pct}%`,
            boxShadow: '0 0 6px rgba(245,217,10,0.5)',
            animation: `boot-bar 0.9s ${delay}s cubic-bezier(0.2,0.8,0.3,1) both`,
          }}
        />
      </div>
    </div>
  )
}

export default function AboutApp() {
  const proficient = [
    ['JavaScript', 88],
    ['HTML / CSS', 90],
    ['Python', 84],
    ['Java', 78],
  ]
  return (
    <div className="p-5 sm:p-6">
      {/* header card */}
      <div className="mb-6 flex items-center gap-4 border border-line bg-surface p-4">
        <div className="grid h-16 w-16 shrink-0 place-items-center border border-neon/40 bg-abyss font-display text-2xl font-black text-neon" style={{ textShadow: '0 0 10px rgba(245,217,10,0.6)' }}>
          JH
        </div>
        <div className="min-w-0">
          <h3 className="font-display text-lg font-bold tracking-wide text-ink">{PERSONAL.name}</h3>
          <p className="font-mono text-xs tracking-[0.18em] text-neon uppercase">{PERSONAL.role}</p>
          <p className="mt-1 flex items-center gap-1.5 font-mono text-xs text-muted">
            <IconPin className="h-3.5 w-3.5 shrink-0 text-cyan" /> {PERSONAL.location}
            <span className="text-dim">·</span> {SKILLS.languages.join(' · ')}
          </p>
        </div>
      </div>

      <h4 className="mb-2 font-mono text-[11px] tracking-[0.3em] text-dim uppercase">// whoami</h4>
      <p className="mb-6 text-sm leading-relaxed text-ink/90">{PERSONAL.bio}</p>

      <div className="mb-6 grid gap-6 sm:grid-cols-2">
        <div>
          <h4 className="mb-3 font-mono text-[11px] tracking-[0.3em] text-dim uppercase">// proficient</h4>
          {proficient.map(([n, p], i) => (
            <SkillBar key={n} name={n} pct={p} delay={0.1 + i * 0.12} />
          ))}
          <h4 className="mt-5 mb-2 font-mono text-[11px] tracking-[0.3em] text-dim uppercase">// familiar</h4>
          <div className="flex flex-wrap gap-1.5">
            {SKILLS.familiar.map((s) => (
              <span key={s} className="border border-line bg-surface px-2 py-0.5 font-mono text-[11px] text-muted">
                {s}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h4 className="mb-3 font-mono text-[11px] tracking-[0.3em] text-dim uppercase">// focus areas</h4>
          <ul className="space-y-1.5">
            {SKILLS.focus.map((f) => (
              <li key={f} className="flex items-start gap-2 font-mono text-xs text-ink/85">
                <span className="mt-0.5 text-neon">▸</span> {f}
              </li>
            ))}
          </ul>
          <h4 className="mt-5 mb-2 font-mono text-[11px] tracking-[0.3em] text-dim uppercase">// certs in progress</h4>
          <ul className="space-y-1.5">
            {SKILLS.certsInProgress.map((c) => (
              <li key={c} className="flex items-start gap-2 font-mono text-xs text-cyan/90">
                <span className="mt-0.5 soft-pulse">◈</span> {c}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* education — compact one-liners */}
      <div className="mb-6">
        <h4 className="mb-3 font-mono text-[11px] tracking-[0.3em] text-dim uppercase">// education</h4>
        <ul className="space-y-2">
          {EDUCATION.map((e) => (
            <li key={e.school} className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 border-l-2 border-line pl-3">
              <span className="font-mono text-[10px] whitespace-nowrap text-dim">{e.period}</span>
              <span className="font-mono text-xs font-bold text-ink">{e.school}</span>
              <span className="font-mono text-[11px] text-muted">{e.degree}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* TryHackMe */}
      <div className="border border-cyan/30 bg-surface p-4">
        <div className="mb-3 flex items-center gap-2">
          <IconShield className="h-4 w-4 text-cyan" />
          <h4 className="font-mono text-[11px] tracking-[0.3em] text-cyan uppercase">TryHackMe // {PERSONAL.tryhackme.username}</h4>
        </div>
        <p className="mb-3 font-mono text-xs text-muted">{PERSONAL.tryhackme.stat}</p>
        <iframe
          src={PERSONAL.tryhackme.badgeUrl}
          title={`TryHackMe badge — ${PERSONAL.tryhackme.username}`}
          loading="lazy"
          sandbox="allow-scripts allow-same-origin"
          className="h-[92px] w-full max-w-[340px] border-0"
        />
      </div>
    </div>
  )
}
