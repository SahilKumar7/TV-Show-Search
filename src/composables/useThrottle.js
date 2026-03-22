import { onScopeDispose } from 'vue'

/**
 * Returns a throttled wrapper around `fn` (leading + trailing).
 * Guarantees at most one call per `interval` ms, but always fires the
 * trailing call so the final invocation is never swallowed.
 */
export function useThrottledFn(fn, interval = 300) {
  let lastRun = 0
  let timer = null

  function throttled(...args) {
    const now = Date.now()
    const remaining = interval - (now - lastRun)

    if (remaining <= 0) {
      clearTimeout(timer)
      timer = null
      lastRun = now
      fn(...args)
    } else if (timer === null) {
      timer = setTimeout(() => {
        lastRun = Date.now()
        timer = null
        fn(...args)
      }, remaining)
    }
  }

  function cancel() {
    clearTimeout(timer)
    timer = null
  }

  onScopeDispose(cancel)

  throttled.cancel = cancel
  return throttled
}
