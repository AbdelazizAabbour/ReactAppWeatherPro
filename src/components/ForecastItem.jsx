import React from "react";

export default function ForecastItem({ item }) {
  return (
    <div>
      <p>{item.dt_txt}</p>
      <p>{Math.round(item.main.temp)}°C</p>
    </div>
  );
}