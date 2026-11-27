
import { AlertCircle, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

interface FetchErrorProps {
  message?: string
  onRetry: () => void
  loading?: boolean
}

export function FetchError({
  message = "Something went wrong while fetching the news.",
  onRetry,
  loading = false,
}: FetchErrorProps) {
  return (
    <div className="flex min-h-[300px] items-center justify-center rounded-xl border border-white/10 bg-[#111318] p-6">
      <div className="flex max-w-md flex-col items-center text-center">
        <div className="mb-5 flex size-14 items-center justify-center rounded-full border border-red-500/30 bg-red-500/10">
          <AlertCircle className="size-7 text-red-500" />
        </div>

        <h3 className="text-lg font-semibold text-white">
          Error fetching news
        </h3>

        <p className="mt-2 text-sm text-gray-400">
          {message}
        </p>

        <Button
          onClick={onRetry}
          disabled={loading}
          className="mt-6 bg-red-600 text-white hover:bg-red-700"
        >
          <RefreshCw
            className={`mr-2 size-4 ${loading ? "animate-spin" : ""}`}
          />
          {loading ? "Fetching..." : "Refetch"}
        </Button>
      </div>
    </div>
  )
}
