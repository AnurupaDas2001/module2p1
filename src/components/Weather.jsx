import { useState } from "react";
import { axiosInstance } from "../api/axiosInstance";
import { weatherEnd, WEATHER_API_KEY } from "../api/api_url";
import "../styles/style.css";

const Weather = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const res = await axiosInstance.get(weatherEnd.current, {
        params: {
          q: city.trim(),
          appid: WEATHER_API_KEY,
          units: "metric",
        },
      });
      setWeather(res.data);
    } catch (err) {
      setError("City not found");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="weather-container">
      <div className="weather-card">
        <h1> Weather App</h1>

        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={fetchWeather}>Search</button>

        {loading && <p className="info">Loading...</p>}
        {error && <p className="error">{error}</p>}

        {weather && (
          <div className="weather-info">
            <h2>{weather.name}</h2>
            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="icon"
            />
            <h3>{weather.main.temp}°C</h3>
            <p>{weather.weather[0].main}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Weather;
