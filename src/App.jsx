import { useEffect, useState } from 'react'
import { WindowProvider } from './os/WindowManager'
import { REGISTRY } from './os/registry'
import { on, EV } from './os/events'
import { store } from './os/storage'
import BootSequence from './components/BootSequence'
import Desktop from './components/Desktop'
import IncomingNotice from './components/IncomingNotice'
import { BSOD } from './components/EasterEggs'

export default function App() {
  const [booted, setBooted] = useState(() => store.sessionGet('jos-booted') === '1')
  const [crashed, setCrashed] = useState(false)

  useEffect(() => on(EV.BSOD, () => setCrashed(true)), [])

  const finishBoot = () => {
    store.sessionSet('jos-booted', '1')
    setBooted(true)
  }

  const reboot = () => {
    store.sessionRemove('jos-booted')
    setCrashed(false)
    setBooted(false)
  }

  return (
    <WindowProvider registry={REGISTRY}>
      <div className="h-full w-full bg-bg">
        {crashed ? (
          <BSOD onReboot={reboot} />
        ) : booted ? (
          <Desktop />
        ) : (
          <BootSequence onDone={finishBoot} />
        )}
        {booted && !crashed && <IncomingNotice />}
        <div className="crt-overlay" />
      </div>
    </WindowProvider>
  )
}
