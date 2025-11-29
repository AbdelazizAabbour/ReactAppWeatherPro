import React from "react";
import ForecastItem from "./ForecastItem";

export default function ForecastList({ data }) {
  return (
    <div>
      {data.list.slice(0,7).map((item,i)=><ForecastItem key={i} item={item} />)}
    </div>
  );
}