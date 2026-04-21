import { useState, useEffect } from "react";
import "./App.css";

const API_KEY = import.meta.env.VITE_API_KEY;

export default function App() {
  const [city, setCity] = useState("Hyderabad");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [error, setError] = useState("");

  const getWeather = async () => {
    try {
      const res = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=7`
      );

      if (!res.ok) throw new Error("City not found");

      const data = await res.json();
      setWeather(data.current);
      setForecast(data.forecast.forecastday);
      setError("");
    } catch (err) {
      setError("City not found");
      setWeather(null);
    }
  };

  useEffect(() => {
    getWeather();
  }, []);

  const getBackground = () => {
    if (!weather) return "default";

    const condition = weather.condition.text.toLowerCase();

    if (condition.includes("sunny")) return "sunny";
    if (condition.includes("rain")) return "rainy";
    if (condition.includes("cloud")) return "cloudy";
    return "default";
  };

  return (
    <div className={`app ${getBackground()}`}>
      <div className="card">
        <h1>🌤 Weather App</h1>

        <div className="search-box">
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city..."
          />
          <button onClick={getWeather}>Search</button>
        </div>

        {error && <p className="error">{error}</p>}

        {weather && (
          <>
            <div className="current">
              <img src={weather.condition.icon} />
              <h1>{weather.temp_c}°C</h1>
              <p>{weather.condition.text}</p>
            </div>

            <div className="extra">
              <span>💧 {weather.humidity}%</span>
              <span>🌬 {weather.wind_kph} km/h</span>
            </div>
          </>
        )}

        {/* Forecast */}
        <div className="forecast">
          {forecast.map((day, index) => (
            <div key={index} className="day">
              <p>{day.date}</p>
              <img src={day.day.condition.icon} />
              <p>{day.day.avgtemp_c}°C</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}