import { RESUMES, PERSONAL } from '../data/content'
import { IconDownload, IconDoc } from '../os/Icons'
import { beep } from '../os/sound'

export default function ResumeApp() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-5 p-6 text-center">
      <IconDoc className="h-14 w-14 text-neon" style={{ filter: 'drop-shadow(0 0 10px rgba(245,217,10,0.5))' }} />
      <div>
        <h3 className="mb-1 font-display text-sm font-bold tracking-[0.25em] text-ink">RESUME // CV</h3>
        <p className="font-mono text-xs text-muted">Select a language version to download</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        {RESUMES.map((r) => (
          <a
            key={r.lang}
            href={r.file}
            download
            onClick={() => beep('click')}
            className="flex cursor-pointer items-center gap-3 border border-line bg-surface px-5 py-3 font-mono text-xs text-ink transition-colors duration-200 hover:border-neon hover:text-neon"
          >
            <span className="border border-current px-1.5 py-0.5 text-[10px] font-bold">{r.lang}</span>
            {r.label}
            <IconDownload className="h-4 w-4" />
          </a>
        ))}
      </div>
      <p className="max-w-xs font-mono text-[10px] leading-relaxed text-dim">
        Prefer email? Reach me at{' '}
        <a href={`mailto:${PERSONAL.email}`} className="cursor-pointer text-cyan hover:underline">
          {PERSONAL.email}
        </a>
      </p>
    </div>
  )
}
