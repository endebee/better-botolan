import { useEffect, useState } from 'react';
import { siteConfig } from '../config/site';

/**
 * 7-day forecast + next-24h rain probability for Botolan, from Open-Meteo
 * (free, no key, CORS-open). Resilient: a failure never breaks the page.
 */
export interface ForecastDay {
  date: string; // ISO date (local)
  code: number;
  tMax: number;
  tMin: number;
  precipProb: number;
}

export interface HourProb {
  time: string; // ISO local, e.g. 2026-12-10T14:00
  prob: number;
}

export interface Forecast {
  daily: ForecastDay[];
  next24h: HourProb[];
}

const CACHE_KEY = 'bb-forecast:v1';
const CACHE_TTL_MS = 30 * 60 * 1000;

function readCache(): Forecast | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { t: number; v: Forecast };
    if (Date.now() - parsed.t > CACHE_TTL_MS) return null;
    return parsed.v;
  } catch {
    return null;
  }
}

const pad = (n: number) => String(n).padStart(2, '0');

export function useForecast() {
  const [data, setData] = useState<Forecast | null>(() => readCache());
  const [error, setError] = useState(false);

  useEffect(() => {
    if (data) return;
    const controller = new AbortController();
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${siteConfig.latitude}` +
      `&longitude=${siteConfig.longitude}` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max` +
      `&hourly=precipitation_probability&forecast_days=7&timezone=Asia%2FManila`;

    fetch(url, { signal: controller.signal })
      .then(r => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      })
      .then(
        (j: {
          daily: {
            time: string[];
            weather_code: number[];
            temperature_2m_max: number[];
            temperature_2m_min: number[];
            precipitation_probability_max: number[];
          };
          hourly: { time: string[]; precipitation_probability: number[] };
        }) => {
          const daily: ForecastDay[] = j.daily.time.map((date, i) => ({
            date,
            code: j.daily.weather_code[i],
            tMax: Math.round(j.daily.temperature_2m_max[i]),
            tMin: Math.round(j.daily.temperature_2m_min[i]),
            precipProb: j.daily.precipitation_probability_max[i] ?? 0,
          }));

          const now = new Date();
          const key = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(
            now.getDate()
          )}T${pad(now.getHours())}:00`;
          const times = j.hourly.time;
          let idx = times.indexOf(key);
          if (idx < 0) idx = 0;
          const next24h: HourProb[] = times
            .slice(idx, idx + 24)
            .map((time, i) => ({
              time,
              prob: j.hourly.precipitation_probability[idx + i] ?? 0,
            }));

          const value: Forecast = { daily, next24h };
          setData(value);
          try {
            sessionStorage.setItem(
              CACHE_KEY,
              JSON.stringify({ t: Date.now(), v: value })
            );
          } catch {
            // best-effort cache
          }
        }
      )
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      });

    return () => controller.abort();
  }, [data]);

  return { data, error };
}
