
export const CITIES = {

  Kathmandu: {
    latitude: 27.7172,
    longitude: 85.3240
  },

  London: {
    latitude: 51.5072,
    longitude: -0.1276
  },

  Tokyo: {
    latitude: 35.6762,
    longitude: 139.6503
  },

  "New York": {
    latitude: 40.7128,
    longitude: -74.0060
  },

  Sydney: {
    latitude: -33.8688,
    longitude: 151.2093
  }

};

// Convert API weather codes into descriptions
export function describeCode(code) {

  if (code === 0)
    return {
      label: "Clear Sky",
      icon: "☀️"
    };

  if ([1, 2].includes(code))
    return {
      label: "Mainly Clear",
      icon: "🌤️"
    };

  if (code === 3)
    return {
      label: "Overcast",
      icon: "☁️"
    };

  if ([45, 48].includes(code))
    return {
      label: "Fog",
      icon: "🌫️"
    };

  if ([51, 53, 55, 56, 57].includes(code))
    return {
      label: "Drizzle",
      icon: "🌦️"
    };

  if ([61, 63, 65, 80, 81, 82].includes(code))
    return {
      label: "Rain",
      icon: "🌧️"
    };

  if ([71, 73, 75, 77, 85, 86].includes(code))
    return {
      label: "Snow",
      icon: "❄️"
    };

  if ([95, 96, 99].includes(code))
    return {
      label: "Thunderstorm",
      icon: "⛈️"
    };

  return {
    label: "Changing Conditions",
    icon: "🌡️"
  };

}

// Fetch weather data
export async function fetchWeather(city, signal) {

  const location = CITIES[city];

  if (!location) {
    throw new Error("Unsupported city");
  }

  const params = new URLSearchParams({

    latitude: location.latitude,

    longitude: location.longitude,

    current:
      "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m",

    timezone: "auto"

  });

  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?${params}`,
    { signal }
  );

  if (!response.ok) {
    throw new Error("Weather API request failed");
  }

  const data = await response.json();

  if (!data.current) {
    throw new Error("Weather data unavailable");
  }

  return {

    ...data.current,

    condition: describeCode(
      data.current.weather_code
    )

  };

}

// Convert Celsius into Fahrenheit
export function temperature(celsius, unit) {

  const value =
    unit === "fahrenheit"
      ? (celsius * 9) / 5 + 32
      : celsius;

  return `${Math.round(value)}°${
    unit === "fahrenheit" ? "F" : "C"
  }`;

}
