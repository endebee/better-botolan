import type { WeatherNow } from '../hooks/useWeather';

/**
 * A short, dynamic safety tip derived from current conditions, tuned for
 * Botolan's hazards (rain/flood, lahar channels, Pinatubo ashfall, heat).
 */
export function weatherTip(w: WeatherNow): {
  tone: 'info' | 'warning' | 'danger';
  text: string;
} {
  if (w.code >= 95) {
    return {
      tone: 'danger',
      text: 'Thunderstorms in the area. Stay indoors, away from rivers and low-lying ground.',
    };
  }
  if ((w.code >= 61 && w.code <= 82) || w.precipProbMax >= 60) {
    return {
      tone: 'warning',
      text: 'Rain is likely. Watch for flooding in low-lying barangays and keep your go-bag ready.',
    };
  }
  if (w.apparent >= 38) {
    return {
      tone: 'warning',
      text: 'High heat index. Stay hydrated, limit midday sun, and check on the elderly.',
    };
  }
  return {
    tone: 'info',
    text: 'Calm conditions right now — a good time to check your emergency kit below.',
  };
}
