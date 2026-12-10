import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  Sun,
  type LucideIcon,
} from 'lucide-react';
import { useForecast } from '../../hooks/useForecast';
import { weatherLabel, type WeatherNow } from '../../hooks/useWeather';
import { weatherTip } from '../../lib/weatherTip';

/** Map a WMO weather code to a simple icon. */
function codeIcon(code: number): LucideIcon {
  if (code === 0 || code === 1) return Sun;
  if (code === 2 || code === 3) return Cloud;
  if (code >= 45 && code <= 48) return CloudFog;
  if (code >= 51 && code <= 57) return CloudDrizzle;
  if (code >= 61 && code <= 67) return CloudRain;
  if (code >= 71 && code <= 77) return CloudSnow;
  if (code >= 80 && code <= 82) return CloudRain;
  if (code >= 95) return CloudLightning;
  return Cloud;
}

function dayLabel(date: string, index: number): string {
  if (index === 0) return 'Today';
  return new Date(`${date}T00:00`).toLocaleDateString('en-PH', {
    weekday: 'short',
  });
}

function hourLabel(time: string): string {
  const h = Number(time.slice(11, 13));
  const ampm = h < 12 ? 'AM' : 'PM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}${ampm}`;
}

/** Renders the dynamic safety tip for the current conditions. */
export function WeatherTip({ weather }: { weather: WeatherNow }) {
  const tip = weatherTip(weather);
  const tone =
    tip.tone === 'danger'
      ? 'bg-error-50 text-error-800'
      : tip.tone === 'warning'
        ? 'bg-warning-50 text-gray-800'
        : 'bg-primary-50 text-primary-800';
  return <p className={`mt-4 px-3 py-2 text-sm ${tone}`}>{tip.text}</p>;
}

function RainOutlook({ hours }: { hours: { time: string; prob: number }[] }) {
  if (hours.length === 0) return null;
  const peak = hours.reduce((m, h) => (h.prob > m.prob ? h : m), hours[0]);
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <p className="text-sm font-semibold text-gray-900">
          Next 24 hours — rain chance
        </p>
        <p className="text-xs text-gray-500">
          {peak.prob >= 40
            ? `Peak ${peak.prob}% ~${hourLabel(peak.time)}`
            : 'Low throughout'}
        </p>
      </div>
      <div className="mt-3 flex h-20 items-end gap-[3px]">
        {hours.map((h, i) => {
          const color =
            h.prob >= 60
              ? 'bg-primary-700'
              : h.prob >= 30
                ? 'bg-primary-400'
                : 'bg-gray-200';
          return (
            <div
              key={h.time}
              className="flex-1"
              title={`${hourLabel(h.time)}: ${h.prob}%`}
            >
              <div
                className={`${color} w-full motion-reduce:transition-none`}
                style={{
                  height: `${Math.max(4, h.prob)}%`,
                  transition: `height 0.6s ease-out ${i * 15}ms`,
                }}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-1 flex justify-between font-mono text-[10px] text-gray-400">
        <span>{hourLabel(hours[0].time)}</span>
        <span>{hours[11] && hourLabel(hours[11].time)}</span>
        <span>{hours[23] && hourLabel(hours[23].time)}</span>
      </div>
    </div>
  );
}

export default function WeatherForecast() {
  const { data, error } = useForecast();

  if (error) return null; // current-weather card already notes unavailability
  if (!data) {
    return (
      <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6 text-sm text-gray-500 shadow-sm">
        Loading the 7-day forecast…
      </div>
    );
  }

  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      {/* 7-day */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary-600">
          7-day forecast · Botolan
        </p>
        <ul className="mt-4 grid grid-cols-7 gap-1 text-center">
          {data.daily.map((d, i) => {
            const Icon = codeIcon(d.code);
            return (
              <li key={d.date} className="flex flex-col items-center gap-1">
                <span className="text-xs font-semibold text-gray-700">
                  {dayLabel(d.date, i)}
                </span>
                <Icon
                  className="h-6 w-6 text-primary-600"
                  aria-label={weatherLabel(d.code)}
                />
                <span className="text-sm font-semibold text-gray-900">
                  {d.tMax}°
                </span>
                <span className="text-xs text-gray-400">{d.tMin}°</span>
                <span className="mt-0.5 inline-flex items-center text-[10px] font-medium text-primary-600">
                  {d.precipProb}%
                </span>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-xs text-gray-500">
          Daily high/low and rain chance. Source: Open-Meteo.
        </p>
      </div>

      {/* 24h rain */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <RainOutlook hours={data.next24h} />
        <p className="mt-4 text-xs text-gray-500">
          For a flood-prone town, the next-day rain outlook matters most — but
          always follow official PAGASA bulletins for warnings.
        </p>
      </div>
    </div>
  );
}
