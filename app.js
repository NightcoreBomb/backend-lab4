const express = require('express');
const hbs = require('hbs');
const path = require('path');

const app = express();
const PORT = 3000;

// ТВІЙ API КЛЮЧ OPENWEATHERMAP (Встав сюди свій ключ)
const API_KEY = 'a109f0b334889bb9e36aae500ed78888'; 

// Налаштування шаблонізатора hbs та шляху до partials
app.set('view engine', 'hbs');
hbs.registerPartials(path.join(__dirname, 'views', 'partials'));

// Функція для отримання погоди з OpenWeatherMap
async function getWeatherData(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=ua`;
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Місто не знайдено');
        return await response.json();
    } catch (error) {
        console.error(error.message);
        return null;
    }
}

// Головна сторінка перенаправляє на /weather/
app.get('/', (req, res) => {
    res.redirect('/weather/');
});

// Маршрут за замовчуванням (місцезнаходження автора)
app.get('/weather/', async (req, res) => {
    const defaultCity = 'Київ'; // Зміни на своє місто
    const weatherData = await getWeatherData(defaultCity);
    res.render('weather.hbs', { weather: weatherData, city: defaultCity });
});

// Маршрут для обраного міста
app.get('/weather/:city', async (req, res) => {
    const city = req.params.city;
    const weatherData = await getWeatherData(city);
    res.render('weather.hbs', { weather: weatherData, city: city });
});

app.listen(PORT, () => {
    console.log(`Сервер запущено на http://localhost:${PORT}`);
});