import { Card, CardContent } from "@/components/ui/card";
import {
  Droplets,
  Thermometer,
  Wind,
} from "lucide-react";

import type {
  WeatherData,
  WeatherLocation,
} from "../types/types";

import {
  getWeatherDescription,
  getWeatherEmoji,
} from "../utils/utils";

interface Props {
  location: WeatherLocation;
  weather: WeatherData;
}

export function CurrentWeather({ location, weather }: Props) {
  const current = weather.current;

  return (
    <Card className="overflow-hidden rounded-2xl">
      <CardContent className="p-6 sm:p-8">
        <p className="text-sm text-muted-foreground">
          {location.name}
          {location.admin1 ? `, ${location.admin1}` : ""}
          {location.country ? `, ${location.country}` : ""}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-6 py-8">
          <div>
            <div className="text-6xl font-bold tracking-tight">
              {Math.round(current.temperature_2m)}°
            </div>

            <p className="mt-3 text-lg">
              {getWeatherDescription(current.weather_code)}
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              Feels like {Math.round(current.apparent_temperature)}°
            </p>
          </div>

          <div className="text-7xl" aria-hidden="true">
            {getWeatherEmoji(
              current.weather_code,
              current.is_day === 1,
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Metric
            icon={<Thermometer className="size-5" />}
            label="Feels like"
            value={`${Math.round(current.apparent_temperature)}°C`}
          />
          <Metric
            icon={<Droplets className="size-5" />}
            label="Humidity"
            value={`${current.relative_humidity_2m}%`}
          />
          <Metric
            icon={<Wind className="size-5" />}
            label="Wind speed"
            value={`${Math.round(current.wind_speed_10m)} km/h`}
          />
        </div>
      </CardContent>
    </Card>
  );
}

function Metric({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-muted/50 p-4">
      <div className="text-muted-foreground">{icon}</div>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="font-semibold">{value}</p>
      </div>
    </div>
  );
}