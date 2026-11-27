import type { Article } from "../sports/shared/types"

export async function fetchGamingNews(): Promise<Article[]> {
  const apiKey = import.meta.env.VITE_NEWS_API_KEY as string | undefined
  if (!apiKey) throw new Error("Missing VITE_NEWS_API_KEY in your .env file.")

  const url = new URL("https://newsapi.org/v2/everything")
  url.searchParams.set("q", "gaming OR video games")
  url.searchParams.set("language", "en")
  url.searchParams.set("sortBy", "publishedAt")
  url.searchParams.set("pageSize", "20")
  url.searchParams.set("apiKey", apiKey)

  const res = await fetch(url)
  if (!res.ok) throw new Error(`News API returned ${res.status}.`)
  const json = await res.json()

  return (json.articles as Record<string, unknown>[]).map((a, i) => ({
    id: String(a.url ?? i),
    title: String(a.title ?? "Untitled"),
    description: a.description ? String(a.description) : undefined,
    url: a.url ? String(a.url) : undefined,
    imageUrl: a.urlToImage ? String(a.urlToImage) : undefined,
    source:
      typeof a.source === "object" && a.source
        ? String((a.source as Record<string, unknown>).name ?? "")
        : undefined,
    publishedAt: a.publishedAt ? String(a.publishedAt) : undefined,
  }))
}