import { useCallback, useEffect, useState } from "react"
import { fetchGamingNews } from "./api"
import type { Article } from "../sports/shared/types"

export function useGamingNews() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let ignore = false

    async function run() {
      try {
        const data = await fetchGamingNews()
        if (!ignore) {
          setArticles(data)
          setError(null)
        }
      } catch (err) {
        if (!ignore) setError(err instanceof Error ? err.message : "Unable to load news.")
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    void run()
    return () => { ignore = true }
  }, [])

  const reload = useCallback(() => {
    setLoading(true)
    setError(null)
    fetchGamingNews()
      .then((data) => setArticles(data))
      .catch((err) => setError(err instanceof Error ? err.message : "Unable to load news."))
      .finally(() => setLoading(false))
  }, [])

  return { articles, loading, error, reload }
}