import { useCallback, useEffect, useState } from "react";
import { CloudSun, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

import { getWeather, searchLocations } from "./api/api";
import { CurrentWeather } from "./components/CurrentWeather";
import { WeatherForecast } from "./components/WeatherForecast";
import { WeatherSearch } from "./components/WeatherSearch";

import type {
  WeatherData,
  WeatherLocation,
} from "./types/types";

interface WeatherPageProps {
  initialCity?: string;
}

export default function WeatherPage({
  initialCity = "Athens",
}: WeatherPageProps) {
  const [location, setLocation] = useState<WeatherLocation | null>(null);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadWeather = useCallback(async (selected: WeatherLocation) => {
    setLoading(true);
    setError("");
    setLocation(selected);

    try {
      const data = await getWeather(selected);
      setWeather(data);
    } catch {
      setError("Unable to load weather. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSearch = useCallback((query: string) => {
    return searchLocations(query);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function initialize() {
      try {
        const locations = await searchLocations(initialCity);

        if (!cancelled && locations[0]) {
          await loadWeather(locations[0]);
        } else if (!cancelled) {
          setError("Default location not found. Search for a city.");
        }
      } catch {
        if (!cancelled) {
          setError("Unable to initialize weather. Search for a city.");
        }
      }
    }

    void initialize();

    return () => {
      cancelled = true;
    };
  }, [initialCity, loadWeather]);

  return (
    <main className="mx-auto w-full max-w-6xl space-y-8 p-4 sm:p-6 lg:p-8">
      <header className="flex items-center gap-3">
        <div className="rounded-xl bg-primary/10 p-3">
          <CloudSun className="size-7 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Weather</h1>
          <p className="text-sm text-muted-foreground">
            Current conditions and the forecast
          </p>
        </div>
      </header>

      <WeatherSearch
        onSearch={handleSearch}
        onSelect={loadWeather}
        loading={loading}
      />

      {error && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-destructive/30 p-4"
        >
          <p className="text-sm text-destructive">{error}</p>
          {location && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => void loadWeather(location)}
              disabled={loading}
            >
              <RefreshCw className="mr-2 size-4" />
              Retry
            </Button>
          )}
        </div>
      )}

      {loading && !weather && (
        <div className="space-y-4" aria-label="Loading weather">
          <Skeleton className="h-72 w-full rounded-2xl" />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-32 rounded-xl" />
            ))}
          </div>
        </div>
      )}

      {weather && location && (
        <div className="space-y-8">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">
              Current weather
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => void loadWeather(location)}
              disabled={loading}
            >
              <RefreshCw
                className={`mr-2 size-4 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </Button>
          </div>

          <CurrentWeather location={location} weather={weather} />
          <WeatherForecast weather={weather} />
        </div>
      )}
    </main>
  );
}