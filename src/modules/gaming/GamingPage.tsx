import { Newspaper, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ArticleCard } from "../sports/shared/ArticleCard"
import { NewsSkeleton } from "../sports/shared/NewsSkeleton"
import { useGamingNews } from "./useGamingNews"

export function GamingPage() {
  const { articles, loading, error, reload } = useGamingNews()

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">News</p>
          <h2 className="text-3xl font-bold tracking-tight">Gaming</h2>
          <p className="mt-1 text-muted-foreground">Latest gaming stories and headlines.</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="sm:ml-auto"
          onClick={() => void reload()}
          disabled={loading}
        >
          <RefreshCw className={loading ? "animate-spin" : ""} />
          Refresh
        </Button>
      </div>

      {loading && <NewsSkeleton />}

      {!loading && error && (
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6">
          <h3 className="font-semibold">Couldn't load news</h3>
          <p className="mt-1 text-sm text-muted-foreground">{error}</p>
          <Button className="mt-4" size="sm" onClick={() => void reload()}>
            Try again
          </Button>
        </div>
      )}

      {!loading && !error && articles.length === 0 && (
        <div className="rounded-xl border border-dashed p-10 text-center">
          <Newspaper className="mx-auto size-8 text-muted-foreground" />
          <h3 className="mt-3 font-semibold">No articles yet</h3>
        </div>
      )}

      {!loading && !error && articles.length > 0 && (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {articles.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      )}
    </div>
  )
}