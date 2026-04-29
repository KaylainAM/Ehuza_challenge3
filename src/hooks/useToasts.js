import { useState, useCallback } from 'react'

let _id = 0

/**
 * useToasts — manages a queue of toast notifications.
 *
 * Returns:
 *   toasts  — array of { id, message, type }
 *   toast   — function(message, type?) to enqueue a new toast
 *   remove  — function(id) to manually dismiss a toast
 */
export function useToasts() {
  const [toasts, setToasts] = useState([])

  const remove = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const toast = useCallback(
    (message, type = 'info') => {
      const id = ++_id
      setToasts((prev) => [...prev, { id, message, type }])
      setTimeout(() => remove(id), 3500)
      return id
    },
    [remove],
  )

  return { toasts, toast, remove }
}
