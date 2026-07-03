import { createContext, useContext, useReducer, useCallback } from 'react'
import { beep } from './sound'

const WindowCtx = createContext(null)

const BASE_Z = 100
let spawnCount = 0

function spawnPosition(defW, defH) {
  const vw = window.innerWidth
  const vh = window.innerHeight
  const w = Math.min(defW, vw - 24)
  const h = Math.min(defH, vh - 90)
  const cx = (vw - w) / 2
  const cy = (vh - 48 - h) / 2
  const offset = (spawnCount++ % 5) * 28
  return {
    x: Math.max(8, Math.round(cx + offset - 56)),
    y: Math.max(8, Math.round(cy + offset - 40)),
    w,
    h,
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'OPEN': {
      const { appId, def } = action
      const existing = state.windows.find((w) => w.appId === appId)
      if (existing) {
        return reducer(
          { ...state, windows: state.windows.map((w) => (w.id === existing.id ? { ...w, minimized: false } : w)) },
          { type: 'FOCUS', id: existing.id },
        )
      }
      const pos = spawnPosition(def.w, def.h)
      const win = {
        id: `${appId}-${Date.now()}`,
        appId,
        ...pos,
        z: state.nextZ,
        minimized: false,
        maximized: false,
        closing: false,
      }
      return { windows: [...state.windows, win], nextZ: state.nextZ + 1 }
    }
    case 'CLOSE_START':
      return {
        ...state,
        windows: state.windows.map((w) => (w.id === action.id ? { ...w, closing: true } : w)),
      }
    case 'CLOSE':
      return { ...state, windows: state.windows.filter((w) => w.id !== action.id) }
    case 'FOCUS': {
      const target = state.windows.find((w) => w.id === action.id)
      if (!target || target.z === state.nextZ - 1) return state
      return {
        windows: state.windows.map((w) => (w.id === action.id ? { ...w, z: state.nextZ } : w)),
        nextZ: state.nextZ + 1,
      }
    }
    case 'MINIMIZE':
      return {
        ...state,
        windows: state.windows.map((w) => (w.id === action.id ? { ...w, minimized: true } : w)),
      }
    case 'RESTORE': {
      const restored = {
        ...state,
        windows: state.windows.map((w) => (w.id === action.id ? { ...w, minimized: false } : w)),
      }
      return reducer(restored, { type: 'FOCUS', id: action.id })
    }
    case 'TOGGLE_MAX':
      return {
        ...state,
        windows: state.windows.map((w) => (w.id === action.id ? { ...w, maximized: !w.maximized } : w)),
      }
    case 'MOVE':
      return {
        ...state,
        windows: state.windows.map((w) => (w.id === action.id ? { ...w, x: action.x, y: action.y } : w)),
      }
    default:
      return state
  }
}

export function WindowProvider({ registry, children }) {
  const [state, dispatch] = useReducer(reducer, { windows: [], nextZ: BASE_Z })

  const open = useCallback(
    (appId) => {
      const def = registry[appId]
      if (!def) return
      beep('open')
      dispatch({ type: 'OPEN', appId, def })
    },
    [registry],
  )

  const close = useCallback((id) => {
    beep('close')
    dispatch({ type: 'CLOSE_START', id })
    setTimeout(() => dispatch({ type: 'CLOSE', id }), 150)
  }, [])

  const focus = useCallback((id) => dispatch({ type: 'FOCUS', id }), [])
  const minimize = useCallback((id) => {
    beep('minimize')
    dispatch({ type: 'MINIMIZE', id })
  }, [])
  const restore = useCallback((id) => {
    beep('open')
    dispatch({ type: 'RESTORE', id })
  }, [])
  const toggleMax = useCallback((id) => {
    beep('click')
    dispatch({ type: 'TOGGLE_MAX', id })
  }, [])
  const move = useCallback((id, x, y) => dispatch({ type: 'MOVE', id, x, y }), [])

  const topWindow = state.windows
    .filter((w) => !w.minimized)
    .reduce((top, w) => (!top || w.z > top.z ? w : top), null)

  const value = {
    windows: state.windows,
    registry,
    topWindowId: topWindow?.id ?? null,
    open,
    close,
    focus,
    minimize,
    restore,
    toggleMax,
    move,
  }

  return <WindowCtx.Provider value={value}>{children}</WindowCtx.Provider>
}

export function useWindows() {
  const ctx = useContext(WindowCtx)
  if (!ctx) throw new Error('useWindows must be used inside WindowProvider')
  return ctx
}
