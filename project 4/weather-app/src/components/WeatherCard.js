import React from 'react';
import './WeatherCard.css';

function WeatherCard({ data }) {
  const { name, main, weather, wind } = data;
  const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

  return (
    <div className="weather-card">
      <h2>{name}</h2>
      <img src={iconUrl} alt={weather[0].description} className="weather-icon" />
      <p className="temperature">{Math.round(main.temp)}°C</p>
      <p className="description">{weather[0].description}</p>
      <div className="weather-details">
        <p>Humidity: {main.humidity}%</p>
        <p>Wind Speed: {wind.speed} m/s</p>
      </div>
    </div>
  );
}

export default WeatherCard;
