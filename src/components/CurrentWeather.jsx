import React from "react";

export default function CurrentWeather({ data }) {
  return (
    <div>
      <h2>{data.name}</h2>
      <p>{Math.round(data.main.temp)}°C</p>
      <p>{data.weather[0].description}</p>
    </div>
  );
}