import { ExternalLink, Newspaper } from "lucide-react"
import type { Article } from "./types"

export function ArticleCard({ article }: { article: Article }) {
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

function formatDate(value: string) {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString()
}