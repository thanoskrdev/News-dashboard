import { useEffect, useState } from "react"
import { ExternalLink, RefreshCw, Newspaper } from "lucide-react"
import { Button } from "../components/ui/button"
import { Skeleton } from "../components/ui/skeleton"

export type NewsCategory = "football" | "basketball" | "tennis" | "gaming"

type Article = {
  id: string
  title: string
  description?: string
  url?: string
  imageUrl?: string
  source?: string
  publishedAt?: string
}

const labels: Record<NewsCategory, string> = {
  football: "Football",
  basketball: "Basketball",
  tennis: "Tennis",
  gaming: "Gaming",
}

export function NewsPage({ category }: { category: NewsCategory }) {
  // Changing `key` automatically resets state cleanly whenever `category` changes
  return <NewsContent key={category} category={category} />
}

function NewsContent({ category }: { category: NewsCategory }) {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadNews = async (signal?: { ignore: boolean }) => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchNews(category)
      if (!signal?.ignore) {
        setArticles(data)
      }
    } catch (err) {
      if (!signal?.ignore) {
        setError(err instanceof Error ? err.message : "Unable to load news.")
      }
    } finally {
      if (!signal?.ignore) {
        setLoading(false)
      }
    }
  }

  useEffect(() => {
    const signal = { ignore: false }

    fetchNews(category)
      .then((data) => {
        if (!signal.ignore) setArticles(data)
      })
      .catch((err) => {
        if (!signal.ignore) {
          setError(err instanceof Error ? err.message : "Unable to load news.")
        }
      })
      .finally(() => {
        if (!signal.ignore) setLoading(false)
      })

    return () => {
      signal.ignore = true
    }
  }, [category])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">News</p>
          <h2 className="text-3xl font-bold tracking-tight">{labels[category]}</h2>
          <p className="mt-1 text-muted-foreground">Latest {labels[category].toLowerCase()} stories from your API.</p>
        </div>
        <Button variant="outline" size="sm" className="sm:ml-auto" onClick={() => void loadNews()} disabled={loading}>
          <RefreshCw className={loading ? "animate-spin" : ""} />
          Refresh
        </Button>
      </div>

      {loading && <NewsSkeleton />}
      {!loading && error && (
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6">
          <h3 className="font-semibold">Couldn’t load news</h3>
          <p className="mt-1 text-sm text-muted-foreground">{error}</p>
          <Button className="mt-4" size="sm" onClick={() => void loadNews()}>Try again</Button>
        </div>
      )}
      {!loading && !error && articles.length === 0 && (
        <div className="rounded-xl border border-dashed p-10 text-center">
          <Newspaper className="mx-auto size-8 text-muted-foreground" />
          <h3 className="mt-3 font-semibold">No articles yet</h3>
          <p className="mt-1 text-sm text-muted-foreground">Connect an API or change the query in the news service.</p>
        </div>
      )}
      {!loading && !error && articles.length > 0 && (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {articles.map((article) => <ArticleCard key={article.id} article={article} />)}
        </div>
      )}
    </div>
  )
}

function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="overflow-hidden rounded-xl border bg-card shadow-sm">
      {article.imageUrl ? (
        <img src={article.imageUrl} alt="" className="aspect-[16/9] w-full object-cover" />
      ) : (
        <div className="flex aspect-[16/9] items-center justify-center bg-muted">
          <Newspaper className="size-10 text-muted-foreground" />
        </div>
      )}
      <div className="space-y-3 p-5">
        <div className="text-xs text-muted-foreground">
          {article.source ?? "News"} {article.publishedAt ? `· ${formatDate(article.publishedAt)}` : ""}
        </div>
        <h3 className="line-clamp-2 text-lg font-semibold">{article.title}</h3>
        {article.description && <p className="line-clamp-3 text-sm text-muted-foreground">{article.description}</p>}
        {article.url && (
          <a href={article.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
            Read article <ExternalLink className="size-3.5" />
          </a>
        )}
      </div>
    </article>
  )
}

function NewsSkeleton() {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="overflow-hidden rounded-xl border p-0">
          <Skeleton className="aspect-[16/9] w-full rounded-none" />
          <div className="space-y-3 p-5">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        </div>
      ))}
    </div>
  )
}

async function fetchNews(category: NewsCategory): Promise<Article[]> {
  const baseUrl = import.meta.env.VITE_NEWS_API_URL as string | undefined
  const apiKey = import.meta.env.VITE_NEWS_API_KEY as string | undefined

  if (!baseUrl) {
    
    return Array.from({ length: 3 }, (_, i) => ({
      id: `${category}-${i}`,
      title: `${labels[category]} news article ${i + 1}`,
      description: "Demo article. Configure VITE_NEWS_API_URL to load real news.",
      source: "Demo API",
      publishedAt: new Date().toISOString(),
    }))
  }

  const url = new URL(baseUrl)
  url.searchParams.set("category", category)
  if (apiKey) url.searchParams.set("apiKey", apiKey)

  const response = await fetch(url)
  if (!response.ok) throw new Error(`News API returned ${response.status}.`)

  const json = await response.json()

  const raw = Array.isArray(json) ? json : (json.articles ?? json.data ?? [])
  return raw.map((item: Record<string, unknown>, index: number) => ({
    id: String(item.id ?? item.url ?? index),
    title: String(item.title ?? "Untitled"),
    description: item.description ? String(item.description) : undefined,
    url: item.url ? String(item.url) : undefined,
    imageUrl: String(item.urlToImage ?? item.imageUrl ?? item.image ?? ""),
    source: typeof item.source === "object" && item.source
      ? String((item.source as Record<string, unknown>).name ?? "")
      : item.source ? String(item.source) : undefined,
    publishedAt: item.publishedAt ? String(item.publishedAt) : undefined,
  }))
}

function formatDate(value: string) {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString()
}