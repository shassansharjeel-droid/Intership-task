import React, { useState, useEffect } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import { fetchWeather } from './services/weatherApi';

function App() {
  // State for the city input
  const [city, setCity] = useState('');
  // State for weather data
  const [weatherData, setWeatherData] = useState(null);
  // State for loading
  const [loading, setLoading] = useState(false);
  // State for error messages
  const [error, setError] = useState('');

  // Function to handle search
  const handleSearch = async () => {
    if (!city.trim()) {
      setError('Please enter a city name.');
      return;
    }
    setLoading(true);
    setError('');
    setWeatherData(null);
    try {
      const data = await fetchWeather(city);
      setWeatherData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Effect to clear error when city changes
  useEffect(() => {
    if (city) {
      setError('');
    }
  }, [city]);

  return (
    <div className="app">
      <h1>Weather App</h1>
      <SearchBar city={city} setCity={setCity} onSearch={handleSearch} />
      {loading && <div className="loader"></div>}
      {error && <p className="error">{error}</p>}
      {weatherData && <WeatherCard data={weatherData} />}
    </div>
  );
}

export default App;
