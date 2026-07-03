import { useState } from 'react'
import { PERSONAL } from '../data/content'
import { IconGithub, IconMail } from '../os/Icons'
import { beep } from '../os/sound'

export default function ContactApp() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(PERSONAL.formspree, {
        method: 'POST',
        body: new FormData(e.target),
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        beep('open')
        setStatus('sent')
        e.target.reset()
      } else {
        throw new Error('bad status')
      }
    } catch {
      beep('error')
      setStatus('error')
    }
  }

  const inputCls =
    'w-full border border-line bg-abyss px-3 py-2 font-mono text-sm text-ink placeholder:text-dim focus:border-neon focus:outline-none transition-colors duration-150'

  return (
    <div className="p-5 sm:p-6">
      <p className="mb-4 font-mono text-[11px] tracking-[0.25em] text-dim uppercase">
        // establish uplink
      </p>

      <div className="mb-5 flex flex-wrap gap-2">
        <a
          href={`mailto:${PERSONAL.email}`}
          onClick={() => beep('click')}
          className="flex cursor-pointer items-center gap-2 border border-line bg-surface px-3 py-2 font-mono text-xs text-ink transition-colors duration-150 hover:border-neon hover:text-neon"
        >
          <IconMail className="h-4 w-4" /> {PERSONAL.email}
        </a>
        <a
          href={PERSONAL.github}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => beep('click')}
          className="flex cursor-pointer items-center gap-2 border border-line bg-surface px-3 py-2 font-mono text-xs text-ink transition-colors duration-150 hover:border-cyan hover:text-cyan"
        >
          <IconGithub className="h-4 w-4" /> github.com/helinskij
        </a>
      </div>

      {status === 'sent' ? (
        <div className="border border-neon/50 bg-neon/5 p-5 text-center" role="status">
          <p className="neon-text mb-1 font-display text-sm font-bold tracking-widest">TRANSMISSION RECEIVED</p>
          <p className="font-mono text-xs text-muted">Message sent. I'll get back to you soon.</p>
          <button
            onClick={() => setStatus('idle')}
            className="mt-3 cursor-pointer border border-line px-3 py-1.5 font-mono text-[11px] text-muted transition-colors duration-150 hover:border-neon hover:text-neon"
          >
            SEND ANOTHER
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="c-name" className="mb-1 block font-mono text-[11px] tracking-widest text-muted uppercase">
                Handle / Name <span className="text-neon">*</span>
              </label>
              <input id="c-name" name="name" required autoComplete="name" className={inputCls} placeholder="V" onKeyDown={() => beep('key')} />
            </div>
            <div>
              <label htmlFor="c-email" className="mb-1 block font-mono text-[11px] tracking-widest text-muted uppercase">
                Email <span className="text-neon">*</span>
              </label>
              <input id="c-email" name="email" type="email" required autoComplete="email" className={inputCls} placeholder="you@nightcity.net" onKeyDown={() => beep('key')} />
            </div>
          </div>
          <div>
            <label htmlFor="c-msg" className="mb-1 block font-mono text-[11px] tracking-widest text-muted uppercase">
              Message <span className="text-neon">*</span>
            </label>
            <textarea id="c-msg" name="message" required rows={5} className={`${inputCls} resize-y`} placeholder="> type your message_" onKeyDown={() => beep('key')} />
          </div>
          {status === 'error' && (
            <p role="alert" className="border border-magenta/50 bg-magenta/10 px-3 py-2 font-mono text-xs text-magenta">
              TRANSMISSION FAILED — try again, or email me directly at {PERSONAL.email}.
            </p>
          )}
          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full cursor-pointer border border-neon bg-neon/10 px-4 py-2.5 font-display text-xs font-bold tracking-[0.3em] text-neon transition-all duration-200 hover:bg-neon hover:text-abyss disabled:cursor-wait disabled:opacity-50 sm:w-auto"
          >
            {status === 'sending' ? 'TRANSMITTING…' : '▸ TRANSMIT'}
          </button>
          <p className="font-mono text-[10px] leading-relaxed text-dim">
            Sent via Formspree. See privacy.txt (taskbar ▸ START) for details.
          </p>
        </form>
      )}
    </div>
  )
}
