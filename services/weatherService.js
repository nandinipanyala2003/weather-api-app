const axios = require("axios");

const fetchWeatherData = async (city) => {
  const apiKey = process.env.API_KEY;

  const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  const response = await axios.get(url);

  const data = response.data;

  return {
    city: data.name,
    country: data.sys.country,
    temperature: data.main.temp,
    humidity: data.main.humidity,
    condition: data.weather[0].main,
    description: data.weather[0].description,
    windSpeed: data.wind.speed,
    icon: data.weather[0].icon,
  };
};

module.exports = {
  fetchWeatherData,
};