
import { Newspaper, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ArticleCard } from "../shared/ArticleCard"
import { FetchError } from "../shared/FetchError"
import { NewsSkeleton } from "../shared/NewsSkeleton"
import { useFootballNews } from "./useFootballNews"

export function FootballPage() {
  const { articles, loading, error, reload } = useFootballNews()

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">
            News
          </p>

          <h2 className="text-3xl font-bold tracking-tight">
            Football
          </h2>

          <p className="mt-1 text-muted-foreground">
            Latest football news and headlines.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          className="sm:ml-auto"
          onClick={() => void reload()}
          disabled={loading}
        >
          <RefreshCw
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </Button>
      </div>

      
      {loading && <NewsSkeleton />}

      
      {!loading && error && (
        <FetchError
          message={error}
          onRetry={() => void reload()}
        />
      )}

      
      {!loading && !error && articles.length === 0 && (
        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-border bg-card p-6 text-center">
          <Newspaper className="mb-4 size-10 text-muted-foreground" />

          <h3 className="text-lg font-semibold">
            No articles yet
          </h3>

          <p className="mt-2 text-sm text-muted-foreground">
            There are no football articles available right now.
          </p>
        </div>
      )}

      
      {!loading && !error && articles.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
            />
          ))}
        </div>
      )}
    </div>
  )
}
