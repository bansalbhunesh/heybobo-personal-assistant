import { useEffect, useState } from 'react';

export default function WeatherCard({ city = 'Delhi' }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [forecast, setForecast] = useState(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        const key = import.meta.env.VITE_OPENWEATHER_API_KEY;
        if (!key) {
          setError('API key not configured');
          return;
        }
        
        // Fetch current weather
        const currentUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}&units=metric`;
        const currentResponse = await fetch(currentUrl);
        
        if (!currentResponse.ok) {
          throw new Error('Weather data not available');
        }
        
        const currentData = await currentResponse.json();
        setData(currentData);
        
        // Fetch 5-day forecast
        const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${key}&units=metric`;
        const forecastResponse = await fetch(forecastUrl);
        
        if (forecastResponse.ok) {
          const forecastData = await forecastResponse.json();
          setForecast(forecastData);
        }
        
        setError(null);
      } catch (err) {
        setError(err.message);
        setData(null);
        setForecast(null);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [city]);

  const getWeatherIcon = (iconCode) => {
    if (!iconCode) return '☀️';
    const iconMap = {
      '01d': '☀️', '01n': '🌙',
      '02d': '⛅', '02n': '☁️',
      '03d': '☁️', '03n': '☁️',
      '04d': '☁️', '04n': '☁️',
      '09d': '🌧️', '09n': '🌧️',
      '10d': '🌦️', '10n': '🌧️',
      '11d': '⛈️', '11n': '⛈️',
      '13d': '❄️', '13n': '❄️',
      '50d': '🌫️', '50n': '🌫️'
    };
    return iconMap[iconCode] || '☀️';
  };

  const getWeatherAdvice = (temp, condition) => {
    if (temp > 30) return { advice: 'Hot day! Stay hydrated and avoid outdoor activities during peak hours.', emoji: '🥵' };
    if (temp < 10) return { advice: 'Cold weather! Dress warmly and consider indoor activities.', emoji: '🥶' };
    if (condition?.includes('rain')) return { advice: 'Rainy day! Perfect for indoor tasks and cozy activities.', emoji: '☔' };
    if (condition?.includes('cloud')) return { advice: 'Cloudy day! Great weather for outdoor activities.', emoji: '☁️' };
    return { advice: 'Perfect weather! Great day to be productive!', emoji: '😊' };
  };

  const getAirQualityStatus = (aqi) => {
    if (aqi <= 50) return { status: 'Good', color: 'text-green-400', emoji: '🟢' };
    if (aqi <= 100) return { status: 'Moderate', color: 'text-yellow-400', emoji: '🟡' };
    if (aqi <= 150) return { status: 'Unhealthy for Sensitive', color: 'text-orange-400', emoji: '🟠' };
    return { status: 'Unhealthy', color: 'text-red-400', emoji: '🔴' };
  };

  if (loading) {
    return (
      <div className="weather-card">
        <div className="text-center">
          <div className="loading-spinner w-12 h-12 mx-auto mb-4"></div>
          <p className="text-white/70">Loading weather...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="weather-card">
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>
          <p className="text-white/70 text-sm">Weather data unavailable</p>
          <p className="text-white/50 text-xs mt-2">{error}</p>
        </div>
      </div>
    );
  }

  const weatherAdvice = getWeatherAdvice(data?.main?.temp, data?.weather?.[0]?.description);
  const airQuality = getAirQualityStatus(75); // Mock AQI value

  return (
    <div className="weather-card">
      <div className="flex-1">
        {/* Current Weather */}
        <div className="flex items-center gap-4 mb-6">
          <div className="text-6xl">
            {getWeatherIcon(data?.weather?.[0]?.icon)}
          </div>
          <div>
            <div className="text-4xl font-bold text-white mb-1">
              {Math.round(data?.main?.temp || 0)}°C
            </div>
            <div className="text-white/80 text-sm capitalize">
              {data?.weather?.[0]?.description}
            </div>
            <div className="text-white/60 text-xs">
              {data?.name}, {data?.sys?.country}
            </div>
          </div>
        </div>

        {/* Weather Details */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="text-center p-3 bg-white/10 rounded-xl">
            <div className="text-white/60 text-xs mb-1">Feels Like</div>
            <div className="text-white font-bold">{Math.round(data?.main?.feels_like || 0)}°C</div>
          </div>
          <div className="text-center p-3 bg-white/10 rounded-xl">
            <div className="text-white/60 text-xs mb-1">Humidity</div>
            <div className="text-white font-bold">{data?.main?.humidity || 0}%</div>
          </div>
          <div className="text-center p-3 bg-white/10 rounded-xl">
            <div className="text-white/60 text-xs mb-1">Wind</div>
            <div className="text-white font-bold">{Math.round(data?.wind?.speed || 0)} m/s</div>
          </div>
          <div className="text-center p-3 bg-white/10 rounded-xl">
            <div className="text-white/60 text-xs mb-1">Pressure</div>
            <div className="text-white font-bold">{data?.main?.pressure || 0} hPa</div>
          </div>
        </div>

        {/* Air Quality */}
        <div className="mb-4 p-3 bg-white/10 rounded-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg">{airQuality.emoji}</span>
              <span className="text-white/80 text-sm">Air Quality</span>
            </div>
            <span className={`font-bold text-sm ${airQuality.color}`}>
              {airQuality.status}
            </span>
          </div>
        </div>

        {/* Weather Advice */}
        <div className="p-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl border border-blue-500/30">
          <div className="flex items-start gap-3">
            <span className="text-2xl">{weatherAdvice.emoji}</span>
            <div>
              <div className="text-white font-semibold text-sm mb-1">Weather Tip</div>
              <div className="text-white/80 text-xs">{weatherAdvice.advice}</div>
            </div>
          </div>
        </div>

        {/* 3-Day Forecast */}
        {forecast && (
          <div className="mt-6">
            <div className="text-white font-semibold text-sm mb-3">3-Day Forecast</div>
            <div className="space-y-2">
              {forecast.list.slice(0, 3).map((item, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-white/10 rounded-lg">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{getWeatherIcon(item.weather[0].icon)}</span>
                    <span className="text-white/80 text-xs">
                      {new Date(item.dt * 1000).toLocaleDateString('en', { weekday: 'short' })}
                    </span>
                  </div>
                  <div className="text-white font-bold text-sm">
                    {Math.round(item.main.temp)}°C
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
