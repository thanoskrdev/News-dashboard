import { Card, CardContent } from "@/components/ui/card";

import type { WeatherData } from "../types/types";
import {
  getWeatherDescription,
  getWeatherEmoji,
} from "../utils/utils";

interface Props {
  weather: WeatherData;
}

export function WeatherForecast({ weather }: Props) {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">7-day forecast</h2>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {weather.daily.time.map((date, index) => (
          <Card key={date} className="rounded-xl">
            <CardContent className="flex flex-col items-center gap-3 p-4 text-center">
              <p className="text-sm font-medium">
                {index === 0
                  ? "Today"
                  : new Date(`${date}T12:00:00`).toLocaleDateString(
                      "en",
                      { weekday: "short" },
                    )}
              </p>

              <span className="text-3xl" aria-hidden="true">
                {getWeatherEmoji(weather.daily.weather_code[index])}
              </span>

              <p className="text-xs text-muted-foreground">
                {getWeatherDescription(weather.daily.weather_code[index])}
              </p>

              <div className="flex gap-2 text-sm">
                <span className="font-semibold">
                  {Math.round(weather.daily.temperature_2m_max[index])}°
                </span>
                <span className="text-muted-foreground">
                  {Math.round(weather.daily.temperature_2m_min[index])}°
                </span>
              </div>

              <p className="text-xs text-muted-foreground">
                Rain:{" "}
                {weather.daily.precipitation_probability_max[index] ?? 0}%
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}