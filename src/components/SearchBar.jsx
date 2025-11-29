import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");

  return (
    <div>
      <input value={value} onChange={e=>setValue(e.target.value)} placeholder="City..." />
      <button onClick={()=>onSearch(value)}>Search</button>
    </div>
  );
}