import type { Article } from "../shared/types"

export async function fetchBasketballNews(): Promise<Article[]> {
  const apiKey = import.meta.env.VITE_NEWS_API_KEY as string | undefined
  if (!apiKey) throw new Error("Missing VITE_NEWS_API_KEY in your .env file.")

  const url = new URL("https://newsapi.org/v2/everything")
  url.searchParams.set("q", "basketball")
  url.searchParams.set("language", "en")
  url.searchParams.set("sortBy", "publishedAt")
  url.searchParams.set("pageSize", "20")
  // Optional: pin to specific outlets, e.g. Gazzetta + Sky Sports
  // url.searchParams.set("domains", "gazzetta.it,skysports.com")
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
    source: typeof a.source === "object" && a.source ? String((a.source as Record<string, unknown>).name ?? "") : undefined,
    publishedAt: a.publishedAt ? String(a.publishedAt) : undefined,
  }))
}