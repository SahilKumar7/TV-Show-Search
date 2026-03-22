import { ref, readonly, onScopeDispose } from 'vue'

/**
 * Returns a debounced wrapper around `fn`.
 * The wrapper exposes `.cancel()` and a reactive `isPending` ref.
 */
export function useDebouncedFn(fn, delay = 400) {
  let timer = null
  const isPending = ref(false)

  function debounced(...args) {
    cancel()
    isPending.value = true
    timer = setTimeout(() => {
      isPending.value = false
      fn(...args)
    }, delay)
  }

  function cancel() {
    if (timer !== null) {
      clearTimeout(timer)
      timer = null
      isPending.value = false
    }
  }

  onScopeDispose(cancel)

  debounced.cancel = cancel
  debounced.isPending = readonly(isPending)

  return debounced
}

/**
 * Reactively debounce a ref value.
 * Returns a readonly ref that updates `delay` ms after the source stops changing.
 */
export function useDebouncedRef(source, delay = 400) {
  const debounced = ref(source.value)
  let timer = null

  function update(val) {
    clearTimeout(timer)
    timer = setTimeout(() => {
      debounced.value = val
    }, delay)
  }

  onScopeDispose(() => clearTimeout(timer))

  return { debounced: readonly(debounced), update }
}
