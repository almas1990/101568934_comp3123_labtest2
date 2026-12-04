
import { useState, useEffect } from 'react';
import { Search, CloudSun } from 'lucide-react';
import { getWeather } from './services/weatherService';
import WeatherCard from './components/WeatherCard';
import './App.css';

function App() {
  const [city, setCity] = useState('Toronto');
  const [search, setSearch] = useState('Toronto');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const subscription = getWeather(search).subscribe({
      next: (data) => {
        setWeather(data);
        setLoading(false);
      },
      error: (err) => {
        setWeather(null);

        if (err.response?.status === 404) {
          setError('City not found. Please enter a valid city.');
        } else if (err.response?.status === 401) {
          setError('Invalid or inactive API key.');
        } else {
          setError('Unable to retrieve weather data. Please try again.');
        }

        setLoading(false);
      },
    });

    return () => subscription.unsubscribe();
  }, [search]);

  const handleSearch = (event) => {
    event.preventDefault();

    const query = city.trim();

    if (!query || query === search) return;

    setLoading(true);
    setError('');
    setSearch(query);
  };

  return (
    <main className="app">
      <header className="header">
        <CloudSun size={40} />
        <h1>Weather Dashboard</h1>
        <p>Real-time weather information around the world</p>
      </header>

      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Enter city name..."
          aria-label="City name"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          required
        />

        <button type="submit">
          <Search size={20} />
          Search
        </button>
      </form>

      {loading && <p className="message">Loading weather data...</p>}

      {error && <p className="error" role="alert">{error}</p>}

      {!loading && !error && weather && (
        <WeatherCard weather={weather} />
      )}

      <footer>
        <p>Powered by OpenWeatherMap API</p>
        <p>Almas Sultana | 101568934</p>
        <p>COMP3123 – Lab Test 2</p>
      </footer>
    </main>
  );
}

export default App;
