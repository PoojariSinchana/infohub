import React, { useEffect, useState } from "react";
import axios from "axios";

const WeatherModule = () => {
  const [data, setData] = useState(null);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get("/api/weather")
      .then(res => {
        setData(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load weather data.");
        setLoading(false);
      });
  }, []);

  if (isLoading) return <p>Loading weather...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Weather</h2>
      <p>City: {data.city}</p>
      <p>Temperature: {data.temperature}°C</p>
      <p>Condition: {data.condition}</p>
    </div>
  );
};

export default WeatherModule;
