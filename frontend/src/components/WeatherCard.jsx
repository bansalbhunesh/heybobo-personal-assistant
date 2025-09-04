import { useEffect, useState } from 'react';

export default function WeatherCard({ city = 'Delhi' }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        const key = import.meta.env.VITE_OPENWEATHER_API_KEY;
        if (!key) {
          setError('API key not configured');
          return;
        }
        
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}&units=imperial`;
        const response = await fetch(url);
        
        if (!response.ok) {
          throw new Error('Weather data not available');
        }
        
        const weatherData = await response.json();
        setData(weatherData);
        setError(null);
      } catch (err) {
        setError(err.message);
        setData(null);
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

  return (
    <div className="weather-card">
      <div className="text-6xl">
        {loading ? '⏳' : error ? '❌' : getWeatherIcon(data?.weather?.[0]?.icon)}
      </div>
      <div className="flex-1">
        <div className="text-4xl font-bold text-gray-700 mb-2">
          {loading ? '--' : error ? '--' : Math.round(data?.main?.temp || 0)}°F
        </div>
        <div className="text-sm text-gray-600 space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-orange-500">⚠️</span>
            <span className="font-semibold">Air-Quality Alert</span>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
            <span className="font-bold">AIOS</span>
          </div>
        </div>
      </div>
    </div>
  );
}
