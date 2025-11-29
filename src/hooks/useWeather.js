import { useState } from "react";
import { getCurrentWeather, getForecast } from "../api/weatherService";

export default function useWeather() {
  const [current, setCurrent] = useState(null);
  const [forecast, setForecast] = useState(null);

  async function searchCity(city) {
    setCurrent(await getCurrentWeather(city));
    setForecast(await getForecast(city));
  }

  return { current, forecast, searchCity };
}