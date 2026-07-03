// Synthesized UI sounds via Web Audio API — no audio files, GDPR-clean.
// Muted by default; toggled from the taskbar and persisted in localStorage.

import { store } from './storage'

let ctx = null
let enabled = store.get('jos-sound') === 'on'

function ensureCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return null
    ctx = new AC()
  }
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

export function isSoundEnabled() {
  return enabled
}

export function setSoundEnabled(on) {
  enabled = on
  store.set('jos-sound', on ? 'on' : 'off')
  if (on) beep('click')
}

function tone({ freq = 440, end = freq, type = 'square', dur = 0.08, vol = 0.05, delay = 0 }) {
  const ac = ensureCtx()
  if (!ac) return
  const t0 = ac.currentTime + delay
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t0)
  osc.frequency.exponentialRampToValueAtTime(Math.max(end, 1), t0 + dur)
  gain.gain.setValueAtTime(vol, t0)
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  osc.connect(gain).connect(ac.destination)
  osc.start(t0)
  osc.stop(t0 + dur + 0.02)
}

const SOUNDS = {
  click: () => tone({ freq: 1400, end: 900, dur: 0.05, vol: 0.04 }),
  hover: () => tone({ freq: 2200, end: 2200, type: 'sine', dur: 0.025, vol: 0.015 }),
  open: () => {
    tone({ freq: 300, end: 900, type: 'sawtooth', dur: 0.12, vol: 0.035 })
    tone({ freq: 1200, end: 1800, type: 'sine', dur: 0.09, vol: 0.03, delay: 0.06 })
  },
  close: () => {
    tone({ freq: 900, end: 250, type: 'sawtooth', dur: 0.13, vol: 0.035 })
  },
  minimize: () => tone({ freq: 700, end: 350, type: 'triangle', dur: 0.1, vol: 0.035 }),
  key: () => tone({ freq: 1800 + Math.random() * 600, end: 1200, dur: 0.02, vol: 0.02 }),
  error: () => {
    tone({ freq: 160, end: 140, type: 'square', dur: 0.14, vol: 0.05 })
    tone({ freq: 120, end: 100, type: 'square', dur: 0.16, vol: 0.05, delay: 0.16 })
  },
  boot: () => {
    tone({ freq: 80, end: 320, type: 'sawtooth', dur: 0.5, vol: 0.04 })
    tone({ freq: 640, end: 1280, type: 'sine', dur: 0.35, vol: 0.03, delay: 0.4 })
  },
  eat: () => tone({ freq: 600, end: 1200, type: 'square', dur: 0.07, vol: 0.045 }),
  gameover: () => {
    tone({ freq: 400, end: 90, type: 'sawtooth', dur: 0.45, vol: 0.05 })
  },
}

export function beep(name) {
  if (!enabled) return
  const fn = SOUNDS[name]
  if (fn) fn()
}
