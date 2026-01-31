const express = require('express');
const router = express.Router();
const axios = require('axios');

// GET /api/weather?city=cityName
router.get('/', async (req, res) => {
    try {
        const { city } = req.query;
        if (!city) {
            return res.status(400).json({ message: 'City is required' });
        }

        const apiKey = process.env.WEATHER_API_KEY?.trim();
        console.log(`Attempting weather fetch for ${city} using key starting with: ${apiKey?.substring(0, 5)}...`);
        const encodedCity = encodeURIComponent(city);
        
        // Fetch current weather
        const currentRes = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${encodedCity}&units=metric&appid=${apiKey}`);
        
        // Fetch 5-day forecast
        const forecastRes = await axios.get(`https://api.openweathermap.org/data/2.5/forecast?q=${encodedCity}&units=metric&appid=${apiKey}`);

        res.json({
            current: currentRes.data,
            forecast: forecastRes.data
        });
    } catch (error) {
        console.error('Weather API Error:', error.response?.data || error.message);
        const status = error.response?.status || 500;
        const message = error.response?.data?.message || 'Error fetching weather data';
        res.status(status).json({ message });
    }
});

module.exports = router;
