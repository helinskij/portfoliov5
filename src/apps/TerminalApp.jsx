import { useEffect, useRef, useState } from 'react'
import { PERSONAL, SKILLS, PROJECTS, EXPERIENCE } from '../data/content'
import { useWindows } from '../os/WindowManager'
import { beep } from '../os/sound'
import { emit, EV } from '../os/events'

const NEOFETCH = String.raw`
      ██╗██╗  ██╗      jakub@jakub-os
      ██║██║  ██║      --------------
      ██║███████║      OS:      JAKUB_OS v5.0 Night City
 ██   ██║██╔══██║      Host:    ${PERSONAL.location}
 ╚█████╔╝██║  ██║      Shell:   visitor_sh
  ╚════╝ ╚═╝  ╚═╝      Role:    CS student / Help desk tech
                       THM:     ${PERSONAL.tryhackme.username} · Top 8%
                       Uptime:  since 2018
`

function makeHandlers({ openApp, print }) {
  return {
    help: () =>
      [
        'AVAILABLE COMMANDS:',
        '  help        show this list',
        '  whoami      short bio',
        '  skills      tech stack',
        '  projects    list projects',
        '  exp         work experience',
        '  open <app>  launch app (about|projects|experience|contact|snake|soccer|resume)',
        '  neofetch    system info',
        '  github      open GitHub profile',
        '  thm         TryHackMe stats',
        '  ls          list files',
        '  hack        [REDACTED]',
        '  clear       clear terminal',
      ].join('\n'),
    whoami: () => PERSONAL.bio,
    skills: () =>
      [
        `PROFICIENT : ${SKILLS.proficient.join(', ')}`,
        `FAMILIAR   : ${SKILLS.familiar.join(', ')}`,
        `FOCUS      : ${SKILLS.focus.join(', ')}`,
      ].join('\n'),
    projects: () =>
      PROJECTS.map((p) => `  [${p.status.padEnd(4)}] ${p.name} — ${p.tech.join('/')}`).join('\n'),
    exp: () =>
      EXPERIENCE.map((j) => `  ${j.period.padEnd(20)} ${j.title} @ ${j.org}`).join('\n'),
    neofetch: () => NEOFETCH,
    github: () => {
      window.open(PERSONAL.github, '_blank', 'noopener')
      return `opening ${PERSONAL.github} ...`
    },
    thm: () => `${PERSONAL.tryhackme.username} — ${PERSONAL.tryhackme.stat}\nopen about.exe for the live badge.`,
    sudo: () => 'visitor is not in the sudoers file. This incident will be reported. :)',
    ls: () =>
      [
        'drwxr-xr-x  visitor  ./',
        '-rwxr-xr-x  jakub    about.exe',
        '-rwxr-xr-x  jakub    terminal.exe',
        '-rwxr-xr-x  jakub    snake.exe',
        '-rwxr-xr-x  jakub    soccer.exe',
        '-rw-r--r--  jakub    resume.pdf',
        '-rw-------  jakub    .secrets.txt',
      ].join('\n'),
    cat: (arg) => {
      if (arg === '.secrets.txt' || arg === 'secrets.txt')
        return [
          '# .secrets.txt — you were not supposed to find this',
          '1. old cheat codes still work on this desktop. ↑↑↓↓←→←→BA',
          '2. the taskbar clock is not as stable as it looks. poke it. five times.',
          '3. `matrix` — follow the yellow rabbit.',
          '4. never, EVER type `rm -rf /`.',
          '5. the grid record on snake.exe is 250. nobody has ever beaten kubah.',
        ].join('\n')
      if (!arg) return 'usage: cat <file>'
      return `cat: ${arg}: No such file or permission denied`
    },
    matrix: () => {
      emit(EV.MATRIX)
      return 'wake up, samurai... (click or ESC to exit)'
    },
    coffee: () =>
      [
        '      ( (',
        '       ) )',
        '    ........',
        '    |      |]',
        '    \\      /',
        "     `----'",
        'brewing... 100% — caffeine.sys loaded.',
      ].join('\n'),
    konami: () => {
      emit(EV.CYBERPSYCHO)
      return 'fine, no keyboard gymnastics needed.'
    },
    rm: async (arg, rest) => {
      const full = [arg, ...(rest || [])].join(' ')
      if (!full.startsWith('-rf')) return 'rm: missing operand (and manners)'
      print('rm: deleting /usr ...', 'text-magenta')
      await new Promise((r) => setTimeout(r, 400))
      print('rm: deleting /home/jakub/portfolio ...', 'text-magenta')
      await new Promise((r) => setTimeout(r, 400))
      print('rm: deleting kernel ... wait. no. NO—', 'text-magenta')
      await new Promise((r) => setTimeout(r, 700))
      emit(EV.BSOD)
      return null
    },
    hack: async () => {
      for (let i = 0; i < 14; i++) {
        await new Promise((r) => setTimeout(r, 90))
        print(
          `  [${String(Math.floor((i / 13) * 100)).padStart(3)}%] bypassing ICE node 0x${Math.random().toString(16).slice(2, 8).toUpperCase()} ... OK`,
          'text-cyan',
        )
      }
      await new Promise((r) => setTimeout(r, 250))
      return 'ACCESS GRANTED. Just kidding — I only do *defensive* security. Check out about.exe ;)'
    },
    open: (arg) => {
      const map = { about: 'about', projects: 'projects', experience: 'experience', exp: 'experience', contact: 'contact', snake: 'snake', soccer: 'soccer', football: 'soccer', resume: 'resume', terminal: 'terminal', privacy: 'privacy' }
      const id = map[arg?.toLowerCase()]
      if (!id) return `usage: open <about|projects|experience|contact|snake|soccer|resume>`
      openApp(id)
      return `launching ${id}.exe ...`
    },
    exit: () => 'nice try. close the window like everyone else. [x] is top right.',
  }
}

export default function TerminalApp({ focused }) {
  const { open: openApp } = useWindows()
  const [history, setHistory] = useState([
    { text: 'JAKUB_OS terminal v5.0 — type `help` to begin', cls: 'text-muted' },
  ])
  const [input, setInput] = useState('')
  const [cmdHistory, setCmdHistory] = useState([])
  const [histIdx, setHistIdx] = useState(-1)
  const inputRef = useRef(null)
  const scrollRef = useRef(null)
  const print = (text, cls) => setHistory((h) => [...h, { text, cls }])
  const handlers = useRef(null)
  if (!handlers.current) handlers.current = makeHandlers({ openApp, print })

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight })
  }, [history])

  useEffect(() => {
    if (focused) inputRef.current?.focus()
  }, [focused])

  const run = async (raw) => {
    const line = raw.trim()
    print(`visitor@jakub-os:~$ ${line}`, 'text-neon')
    if (!line) return
    setCmdHistory((h) => [line, ...h])
    const [cmd, ...args] = line.split(/\s+/)
    if (cmd === 'clear') {
      setHistory([])
      return
    }
    const fn = handlers.current[cmd.toLowerCase()]
    if (!fn) {
      beep('error')
      print(`command not found: ${cmd} — try \`help\``, 'text-magenta')
      return
    }
    const out = await fn(args[0], args.slice(1))
    if (out) print(out)
  }

  const onKeyDown = (e) => {
    beep('key')
    if (e.key === 'Enter') {
      run(input)
      setInput('')
      setHistIdx(-1)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const next = Math.min(histIdx + 1, cmdHistory.length - 1)
      if (cmdHistory[next]) {
        setHistIdx(next)
        setInput(cmdHistory[next])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const next = histIdx - 1
      setHistIdx(next)
      setInput(next >= 0 ? cmdHistory[next] : '')
    }
  }

  return (
    <div
      ref={scrollRef}
      className="h-full cursor-text overflow-y-auto bg-abyss p-4 font-mono text-xs leading-relaxed"
      onClick={() => inputRef.current?.focus()}
    >
      {history.map((l, i) => (
        <pre key={i} className={`whitespace-pre-wrap ${l.cls || 'text-ink/85'}`}>{l.text}</pre>
      ))}
      <div className="flex items-center gap-2">
        <span className="shrink-0 text-neon">visitor@jakub-os:~$</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          className="grow bg-transparent text-ink caret-neon outline-none"
          aria-label="Terminal input"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
        />
      </div>
    </div>
  )
}
