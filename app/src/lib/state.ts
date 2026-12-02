import { useCallback, useEffect, useState } from 'react'

// 🧭 Tiny hash router: #/welcome, #/home, #/tours, #/tour/<id>, ...
export function useRoute() {
  const read = () => window.location.hash.replace(/^#\/?/, '') || 'welcome'
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const onHash = () => {
      setRoute(read())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  return route
}

export const go = (path: string) => {
  window.location.hash = `/${path}`
}

// ❤️ Favorites, kept on this device
const KEY = 'pv-favorites'
const load = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]')
  } catch {
    return []
  }
}

export function useFavorites() {
  const [ids, setIds] = useState<string[]>(load)
  const toggle = useCallback((id: string) => {
    setIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      try {
        localStorage.setItem(KEY, JSON.stringify(next))
      } catch {
        /* storage unavailable: keep in memory only */
      }
      return next
    })
  }, [])
  return { ids, has: (id: string) => ids.includes(id), toggle }
}
export type Favorites = ReturnType<typeof useFavorites>

// 💬 Short message at the bottom of the screen
export function useToast() {
  const [msg, setMsg] = useState<string | null>(null)
  useEffect(() => {
    if (!msg) return
    const t = setTimeout(() => setMsg(null), 2600)
    return () => clearTimeout(t)
  }, [msg])
  return { msg, show: setMsg }
}
