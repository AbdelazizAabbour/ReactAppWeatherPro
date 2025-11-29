const API = import.meta.env.VITE_WEATHER_KEY;

export async function getCurrentWeather(city) {
  const r = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API}&units=metric`);
  return await r.json();
}
export async function getForecast(city) {
  const r = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API}&units=metric`);
  return await r.json();
}