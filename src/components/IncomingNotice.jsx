import { useState } from 'react'
import { useWindows } from '../os/WindowManager'
import { beep } from '../os/sound'
import { store } from '../os/storage'

// Named "IncomingNotice" (matching the in-universe incoming_notice.sys)
// rather than anything cookie-ish: adblocker filter lists block resource
// URLs containing "CookieBanner"/"cookie-banner", which nuked this module
// in dev mode and white-screened the whole site for adblock users.
export default function IncomingNotice() {
  const [seen, setSeen] = useState(() => store.get('jos-consent') === '1')
  const { open } = useWindows()
  if (seen) return null

  const dismiss = () => {
    beep('click')
    store.set('jos-consent', '1')
    setSeen(true)
  }

  return (
    <div
      className="win-open fixed bottom-16 left-1/2 z-[8600] w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 border border-neon/40 bg-panel/95 p-4 backdrop-blur-md sm:left-auto sm:right-4 sm:translate-x-0"
      style={{ boxShadow: 'var(--shadow-window)' }}
      role="region"
      aria-label="Privacy notice"
    >
      <p className="mb-1 font-mono text-[11px] font-bold tracking-[0.25em] text-neon uppercase">
        ▸ incoming_notice.sys
      </p>
      <p className="mb-3 font-mono text-xs leading-relaxed text-ink/85">
        No tracking cookies, no analytics, no ads. This site only stores local preferences (sound,
        high scores) in your browser. The contact form is handled by Formspree.
      </p>
      <div className="flex gap-2">
        <button
          onClick={dismiss}
          className="cursor-pointer border border-neon bg-neon/10 px-4 py-1.5 font-mono text-[11px] font-bold tracking-widest text-neon transition-colors duration-150 hover:bg-neon hover:text-abyss"
        >
          ACKNOWLEDGED
        </button>
        <button
          onClick={() => {
            beep('click')
            open('privacy')
          }}
          className="cursor-pointer border border-line px-4 py-1.5 font-mono text-[11px] tracking-widest text-muted transition-colors duration-150 hover:border-cyan hover:text-cyan"
        >
          PRIVACY.TXT
        </button>
      </div>
    </div>
  )
}
