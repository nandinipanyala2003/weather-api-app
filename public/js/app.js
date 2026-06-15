const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");

searchBtn.addEventListener("click", async () => {
  const city = cityInput.value.trim();

  if (!city) {
    alert("Please enter a city name");
    return;
  }

  try {
    weatherResult.innerHTML = "<h2>Loading...</h2>";

    const response = await fetch(
      `/api/weather?city=${city}`
    );

    const result = await response.json();

    if (!result.success) {
      weatherResult.innerHTML = `
        <h2>Error</h2>
        <p>${result.message}</p>
      `;
      return;
    }

    const weather = result.data;

    // Country Code -> Full Country Name
    const countryName = new Intl.DisplayNames(
      ["en"],
      { type: "region" }
    ).of(weather.country);

    // Date, Day & Time
    const now = new Date();

    const currentDate = now.toLocaleDateString("en-IN");

    const currentTime = now.toLocaleTimeString("en-IN");

    const currentDay = now.toLocaleDateString(
      "en-IN",
      {
        weekday: "long",
      }
    );

    weatherResult.innerHTML = `
      <h2>${weather.city}, ${countryName}</h2>

      <p><strong>📅 Date:</strong> ${currentDate}</p>

      <p><strong>📆 Day:</strong> ${currentDay}</p>

      <p><strong>⏰ Time:</strong> ${currentTime}</p>

      <hr>

      <p><strong>🌡 Temperature:</strong> ${Math.round(
        weather.temperature
      )}°C</p>

      <p><strong>☁ Condition:</strong> ${weather.condition}</p>

      <p><strong>📝 Description:</strong> ${weather.description}</p>

      <p><strong>💧 Humidity:</strong> ${weather.humidity}%</p>

      <p><strong>🌬 Wind Speed:</strong> ${weather.windSpeed} m/s</p>

      <img
        src="https://openweathermap.org/img/wn/${weather.icon}@2x.png"
        alt="Weather Icon"
      />
    `;
  } catch (error) {
    weatherResult.innerHTML = `
      <h2>Error</h2>
      <p>Failed to fetch weather data</p>
    `;
  }
});