export type WeatherNow = { temperature: number; windspeed: number; precipitation: number };

export async function fetchWeatherByDate(lat: number, lon: number, dateISO: string): Promise<WeatherNow> {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    `&start_date=${dateISO}&end_date=${dateISO}` +
    `&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max`;

  const res = await fetch(url);
  const data = await res.json();
  const d = data?.daily ?? {};
  const tmax = d.temperature_2m_max?.[0];
  const tmin = d.temperature_2m_min?.[0];
  return {
    temperature: typeof tmax === "number" && typeof tmin === "number" ? (tmax + tmin) / 2 : 20,
    windspeed: d.wind_speed_10m_max?.[0] ?? 5,
    precipitation: d.precipitation_sum?.[0] ?? 0,
  };
}
