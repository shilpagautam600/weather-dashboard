
import { useEffect, useState } from "react";

import WeatherCard from "../components/WeatherCard";

import {
  CITIES,
  fetchWeather,
  temperature
} from "../services/weatherApi";

function Home({ unit, onToggleUnit }) {

  const [city, setCity] = useState("Kathmandu");

  const [weather, setWeather] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  // Fetch weather whenever the city changes
  useEffect(() => {

    const controller = new AbortController();

    async function loadWeather() {

      setLoading(true);
      setError("");

      try {

        const result = await fetchWeather(
          city,
          controller.signal
        );

        setWeather(result);

      } catch (err) {

        if (err.name !== "AbortError") {

          setError(
            "Unable to load weather. Check your internet connection."
          );

        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }

    }

    loadWeather();

    // Cancel outdated requests
    return () => controller.abort();

  }, [city]);

  return (

    <section className="dashboard">

      {/* Dashboard heading */}

      <div className="heading">

        <div>

          <p className="eyebrow">
            LIVE WEATHER OVERVIEW
          </p>

          <h1>
            Weather, wherever you are.
          </h1>

          <p className="muted">
            Explore current conditions around the world.
          </p>

        </div>

        <button
          className="toggle"
          onClick={onToggleUnit}
        >
          Show {unit === "celsius" ? "°F" : "°C"}
        </button>

      </div>

      {/* City selection */}

      <div className="controls">

        <label htmlFor="city">
          Choose a city
        </label>

        <select
          id="city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        >

          {Object.keys(CITIES).map((item) => (

            <option key={item} value={item}>
              {item}
            </option>

          ))}

        </select>

        <small>
          Weather updates automatically when the city changes.
        </small>

      </div>

      {/* Weather information */}

      <section
        className="weather panel"
        aria-live="polite"
        aria-busy={loading}
      >

        <div className="weather-head">

          <div>

            <p className="eyebrow">
              CURRENT CONDITIONS
            </p>

            <h2>{city}</h2>

            {weather && (

              <small className="muted">
                Local time: {weather.time.replace("T", " ")}
              </small>

            )}

          </div>

          {weather && (

            <span className="weather-icon">
              {weather.condition.icon}
            </span>

          )}

        </div>

        {/* Loading message */}

        {loading && (

          <p className="loading">
            Loading latest weather...
          </p>

        )}

        {/* Error message */}

        {error && (

          <p className="error" role="alert">
            {error}
          </p>

        )}

        {/* Display weather */}

        {!loading && !error && weather && (

          <>

            <div className="temp-row">

              <h1 className="temp">

                {temperature(
                  weather.temperature_2m,
                  unit
                )}

              </h1>

              <div>

                <h3>
                  {weather.condition.label}
                </h3>

                <p className="muted">

                  Feels like{" "}

                  {temperature(
                    weather.apparent_temperature,
                    unit
                  )}

                </p>

              </div>

            </div>

            {/* Weather cards */}

            <div className="metrics">

              <WeatherCard
                icon="💧"
                label="Humidity"
                value={`${weather.relative_humidity_2m}%`}
                detail="Relative humidity"
              />

              <WeatherCard
                icon="🌬️"
                label="Wind Speed"
                value={`${Math.round(weather.wind_speed_10m)} km/h`}
                detail="At 10 metres"
              />

              <WeatherCard
                icon="🌡️"
                label="Feels Like"
                value={temperature(
                  weather.apparent_temperature,
                  unit
                )}
                detail="Apparent temperature"
              />

            </div>

          </>

        )}

      </section>

      <p className="note">
        Weather data provided by Open-Meteo.
      </p>

    </section>

  );

}

export default Home;
