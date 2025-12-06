// API key for OpenWeatherMap (replace with your own key)
const API_KEY = 'YOUR_API_KEY_HERE'; // Get from https://openweathermap.org/api
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Function to fetch weather data
export const fetchWeather = async (city) => {
  try {
    const response = await fetch(`${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`);
    if (!response.ok) {
      throw new Error('City not found or network error');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error('Unable to fetch weather data. Please try again.');
  }
};
