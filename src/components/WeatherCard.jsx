
import {
  Droplets, Wind, Gauge, Eye, Cloud,
  Sunrise, Sunset, Thermometer,
  Compass, MapPin
} from 'lucide-react';

export default function WeatherCard({ weather }) {
  const { main, wind, clouds, sys } = weather;

  const formatTime = (timestamp) => {
    return new Date(
      (timestamp + weather.timezone) * 1000
    ).toLocaleTimeString('en-CA', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'UTC',
    });
  };

  const details = [
    { icon: Droplets, label: 'Humidity', value: `${main.humidity}%` },
    { icon: Wind, label: 'Wind Speed', value: `${(wind.speed * 3.6).toFixed(1)} km/h` },
    { icon: Gauge, label: 'Pressure', value: `${main.pressure} hPa` },
    { icon: Eye, label: 'Visibility', value: `${weather.visibility / 1000} km` },
    { icon: Thermometer, label: 'Minimum Temperature', value: `${main.temp_min}°C` },
    { icon: Thermometer, label: 'Maximum Temperature', value: `${main.temp_max}°C` },
    { icon: Cloud, label: 'Cloudiness', value: `${clouds.all}%` },
    { icon: Compass, label: 'Wind Direction', value: `${wind.deg}°` },
    { icon: Sunrise, label: 'Sunrise', value: formatTime(sys.sunrise) },
    { icon: Sunset, label: 'Sunset', value: formatTime(sys.sunset) },
    { icon: MapPin, label: 'Latitude', value: weather.coord.lat },
    { icon: MapPin, label: 'Longitude', value: weather.coord.lon },
  ];

  return (
    <div className="weather-card">
      <div className="weather-main">
        <div>
          <h2>{weather.name}, {sys.country}</h2>
          <h1 className="temperature">
            {Math.round(main.temp)}°C
          </h1>
          <p className="condition">
            {weather.weather[0].description}
          </p>
          <p>Feels like {Math.round(main.feels_like)}°C</p>
        </div>

        <img
          className="weather-icon"
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
          alt={weather.weather[0].description}
        />
      </div>

      <h3>Weather Details</h3>

      <div className="details-grid">
        {details.map(({ icon: Icon, label, value }) => (
          <div className="detail-card" key={label}>
            <Icon size={24} />
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
