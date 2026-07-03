// Tiny event bus for OS-wide easter eggs (toasts, BSOD, matrix rain).
export function emit(name, detail) {
  window.dispatchEvent(new CustomEvent(name, { detail }))
}

export function on(name, handler) {
  const fn = (e) => handler(e.detail)
  window.addEventListener(name, fn)
  return () => window.removeEventListener(name, fn)
}

export const EV = {
  TOAST: 'jos-toast',
  BSOD: 'jos-bsod',
  MATRIX: 'jos-matrix',
  CYBERPSYCHO: 'jos-cyberpsycho',
}

export function toast(title, msg) {
  emit(EV.TOAST, { title, msg })
}
