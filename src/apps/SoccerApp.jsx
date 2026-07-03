import { useState } from 'react'
import { IconExternal } from '../os/Icons'
import { beep } from '../os/sound'

const GAME_URL = 'https://helinskij.github.io/paper_football/'

export default function SoccerApp() {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className="relative flex h-full flex-col bg-abyss">
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-line px-3 py-1.5">
        <p className="font-mono text-[10px] tracking-wider text-muted">
          <span className="text-neon">MULTIPLAYER</span> — live server, challenge other runners
        </p>
        <a
          href={GAME_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => beep('click')}
          className="flex shrink-0 cursor-pointer items-center gap-1 font-mono text-[10px] text-cyan opacity-70 transition-opacity duration-150 hover:opacity-100"
          aria-label="Open Paper Soccer in a new tab"
        >
          FULLSCREEN <IconExternal className="h-3 w-3" />
        </a>
      </div>
      <div className="relative min-h-0 grow">
        {!loaded && (
          <div className="absolute inset-0 grid place-items-center">
            <p className="font-crt text-lg text-neon">
              CONNECTING TO MATCH SERVER<span className="blink">▊</span>
            </p>
          </div>
        )}
        <iframe
          src={GAME_URL}
          title="Paper Soccer — multiplayer browser game by Jakub Helinski"
          onLoad={() => setLoaded(true)}
          sandbox="allow-scripts allow-same-origin allow-popups"
          className={`h-full w-full border-0 transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          allow="fullscreen"
        />
      </div>
    </div>
  )
}
