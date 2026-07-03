// Crash-proof storage access. When a browser blocks cookies/site data,
// even *reading* localStorage throws a SecurityError — which would kill
// the whole bundle and white-screen the site. Every access goes through
// these helpers so blocked storage just means "no saved preferences".

function safe(fn, fallback = null) {
  try {
    return fn()
  } catch {
    return fallback
  }
}

export const store = {
  get: (key) => safe(() => localStorage.getItem(key)),
  set: (key, value) => safe(() => localStorage.setItem(key, value)),
  remove: (key) => safe(() => localStorage.removeItem(key)),
  sessionGet: (key) => safe(() => sessionStorage.getItem(key)),
  sessionSet: (key, value) => safe(() => sessionStorage.setItem(key, value)),
  sessionRemove: (key) => safe(() => sessionStorage.removeItem(key)),
}
