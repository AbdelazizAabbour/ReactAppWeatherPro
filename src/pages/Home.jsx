import React, { useState } from "react";
import SearchBar from "../components/SearchBar";
import CurrentWeather from "../components/CurrentWeather";
import ForecastList from "../components/ForecastList";
import useWeather from "../hooks/useWeather";

export default function Home() {
  const [city, setCity] = useState(""); 
  const { current, forecast, searchCity } = useWeather();

  const handleSearch = (value) => {
    if (!value) return;
    setCity(value);
    searchCity(value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <SearchBar onSearch={handleSearch} />

      {current && <CurrentWeather data={current} />}

      {forecast && <ForecastList data={forecast} />}
    </div>
  );
}
