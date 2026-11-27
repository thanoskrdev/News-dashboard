import { useState } from "react";
import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import type { WeatherLocation } from "../types/types";

interface Props {
  onSearch: (query: string) => Promise<WeatherLocation[]>;
  onSelect: (location: WeatherLocation) => void;
  loading?: boolean;
}

export function WeatherSearch({
  onSearch,
  onSelect,
  loading = false,
}: Props) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<WeatherLocation[]>([]);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!query.trim()) return;

    setSearching(true);
    setError("");
    setResults([]);

    try {
      const locations = await onSearch(query.trim());
      setResults(locations);

      if (!locations.length) {
        setError("No locations found. Try another city.");
      }
    } catch {
      setError("Location search failed. Please try again.");
    } finally {
      setSearching(false);
    }
  }

  return (
    <div className="space-y-3">
      <form onSubmit={handleSearch} className="flex gap-2">
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search for a city..."
          aria-label="Search for a city"
        />
        <Button
          type="submit"
          disabled={searching || loading || !query.trim()}
        >
          <Search className="mr-2 size-4" />
          Search
        </Button>
      </form>

      {error && (
        <p role="status" className="text-sm text-destructive">
          {error}
        </p>
      )}

      {results.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">
            Select a location
          </p>

          {results.map((location) => (
            <Button
              key={location.id}
              type="button"
              variant="outline"
              className="h-auto w-full justify-start py-3 text-left"
              onClick={() => {
                onSelect(location);
                setResults([]);
                setError("");
              }}
            >
              <span>
                <span className="block">{location.name}</span>
                <span className="text-xs text-muted-foreground">
                  {[location.admin1, location.country]
                    .filter(Boolean)
                    .join(", ")}
                </span>
              </span>
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}