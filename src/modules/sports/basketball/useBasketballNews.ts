
import { useCallback, useEffect, useRef, useState } from "react"
import { fetchBasketballNews } from "./api"
import type { Article } from "../shared/types"

export function useBasketballNews() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const requestId = useRef(0)

  const fetchData = useCallback(async () => {
    const id = ++requestId.current

    try {
      const data = await fetchBasketballNews()

      if (id !== requestId.current) return

      setArticles(data)
      setError(null)
    } catch (err) {
      if (id !== requestId.current) return

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load basketball news. Please try again.",
      )
    } finally {
      if (id === requestId.current) {
        setLoading(false)
      }
    }
  }, [])

  useEffect(() => {
    let cancelled = false

    // Defer the initial request until after the effect body finishes.
    queueMicrotask(() => {
      if (!cancelled) {
        void fetchData()
      }
    })

    return () => {
      cancelled = true
      requestId.current += 1
    }
  }, [fetchData])

  const reload = useCallback(async () => {
    setLoading(true)
    setError(null)
    await fetchData()
  }, [fetchData])

  return { articles, loading, error, reload }
}
