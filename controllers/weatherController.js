const {
  fetchWeatherData,
} = require("../services/weatherService");

const getWeather = async (req, res) => {
  try {
    const city = req.query.city;

    if (!city) {
      return res.status(400).json({
        success: false,
        message: "City is required",
      });
    }

    const weather = await fetchWeatherData(city);

    res.status(200).json({
      success: true,
      data: weather,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getWeather,
};