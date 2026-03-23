"use client";

import { useState } from "react";

type WeatherData = {
  name: string;
  weather: { description: string }[];
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
};

export default function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const getWeather = async () => {
    setError("");
    setWeather(null);

    if (!city.trim()) {
      setError("Please enter a city.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }

      setWeather(data);
    } catch (err) {
      setError("Failed to fetch weather. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ padding: "24px", color: "white" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>Weather App</h1>
      <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && getWeather()}
          style={{
            padding: "10px",
            color: "white",
            backgroundColor: "#111",
            border: "1px solid #555",
            borderRadius: "6px",
          }}
        />
        <button
          onClick={getWeather}
          disabled={loading}
          style={{
            padding: "10px 16px",
            borderRadius: "6px",
            border: "none",
            cursor: loading ? "not-allowed" : "pointer",
            backgroundColor: "#2563eb",
            color: "white",
          }}
        >
          {loading ? "Loading..." : "Get Weather"}
        </button>
      </div>

      {error && <p style={{ marginTop: "20px", color: "#f87171" }}>{error}</p>}

      {weather && (
        <div
          style={{
            marginTop: "24px",
            padding: "16px",
            border: "1px solid #444",
            borderRadius: "8px",
            maxWidth: "400px",
          }}
        >
          <h2 style={{ fontSize: "24px", marginBottom: "12px" }}>
            {weather.name}
          </h2>
          <p>Description: {weather.weather[0].description}</p>
          <p>Temperature: {weather.main.temp}°C</p>
          <p>Feels Like: {weather.main.feels_like}°C</p>
          <p>Humidity: {weather.main.humidity}%</p>
        </div>
      )}
    </main>
  );
}
