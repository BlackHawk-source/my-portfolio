 

const weatherForm = document.getElementById('weather-form');
const cityInput = document.getElementById('city-input');
const statusMessage = document.getElementById('status-message');
const weatherDisplay = document.getElementById('weather-display');

const displayCity = document.getElementById('display-city');
const displayDesc = document.getElementById('display-desc');
const metricTemp = document.getElementById('metric-temp');
const metricHumidity = document.getElementById('metric-humidity');
const metricWind = document.getElementById('metric-wind');

weatherForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (!city) return;

  statusMessage.style.color = 'var(--text-muted)';
  statusMessage.textContent = 'Fetching current live data...';
  weatherDisplay.style.display = 'none';

  try {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
    const geoResponse = await fetch(geoUrl);
    
    if (!geoResponse.ok) {
      throw new Error('Network interruption encountered while tracking city location data.');
    }
    
    const geoData = await geoResponse.json();
    
    if (!geoData.results || geoData.results.length === 0) {
      throw new Error(`City "${city}" could not be located. Please verify spelled text parameters.`);
    }

    const { latitude, longitude, name, country } = geoData.results[0];

const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;    const weatherResponse = await fetch(weatherUrl);

    if (!weatherResponse.ok) {
      throw new Error('Failed to retrieve current environmental metrics from the weather REST API node.');
    }

    const weatherData = await weatherResponse.json();

    displayCity.textContent = `${name}, ${country}`;
    displayDesc.textContent = interpretWeatherCode(weatherData.current.weather_code);
metricTemp.textContent = `${Math.round(weatherData.current.temperature_2m)}°C`;    metricHumidity.textContent = `${weatherData.current.relative_humidity_2m}%`;
    metricWind.textContent = `${weatherData.current.wind_speed_10m} km/h`;

    statusMessage.textContent = '';
    weatherDisplay.style.display = 'block';

  } catch (error) {
    statusMessage.style.color = '#dc3545';
    statusMessage.textContent = error.message || 'An unexpected operational failure structural glitch occurred.';
    console.error('API Pipeline Runtime Debug Log Error Context:', error);
  }
});

function interpretWeatherCode(code) {
  if (code === 0) return 'Clear Skies';
  if (code >= 1 && code <= 3) return 'Partly Cloudy';
  if (code >= 45 && code <= 48) return 'Foggy Atmosphere Conditions';
  if (code >= 51 && code <= 67) return 'Drizzle / Active Rainfall precipitation';
  if (code >= 71 && code <= 77) return 'Snow Flurry fall activity';
  if (code >= 80 && code <= 82) return 'Heavy Dynamic Showers';
  if (code >= 95 && code <= 99) return 'Severe Thunderstorm System';
  return 'Overcast Variable Conditions';
}