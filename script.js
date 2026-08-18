const API_KEY = "672044026af54e81aa4e8d62d02037b9";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherCard = document.getElementById("weatherCard");

const city = document.getElementById("city");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");

const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const feelsLike = document.getElementById("feelsLike");
const clouds = document.getElementById("clouds");

const weatherIcon = document.getElementById("weatherIcon");
const error = document.getElementById("error");


async function getWeather() {

    const cityName = cityInput.value.trim();

    if (cityName === "") {

        error.textContent = "Please enter a city name.";

        return;
    }

    error.textContent = "";

    try {

        const url =
            `https://api.openweathermap.org/data/2.5/weather?` +
            `q=${cityName}&appid=${API_KEY}&units=metric`;

        const response = await fetch(url);

        if (!response.ok) {

            throw new Error("City not found");
        }

        const data = await response.json();

        // console.log(data);

        displayWeather(data);

    } catch (err) {

        weatherCard.style.display = "none";

        error.textContent =
            "Unable to find weather for this city.";
    }
}


function displayWeather(data) {

    city.textContent =
        `${data.name}, ${data.sys.country}`;

    temperature.textContent =
        Math.round(data.main.temp);

    description.textContent =
        data.weather[0].description;

    humidity.textContent =
        `${data.main.humidity}%`;

    wind.textContent =
        `${data.wind.speed} m/s`;

    feelsLike.textContent =
        `${Math.round(data.main.feels_like)}°C`;

    clouds.textContent =
        `${data.clouds.all}%`;

    const iconCode =
        data.weather[0].icon;

    weatherIcon.src =
        `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    weatherIcon.alt =
        data.weather[0].description;

    weatherCard.style.display = "block";
}


searchBtn.addEventListener(
    "click",
    getWeather
);


cityInput.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {

            getWeather();
        }

    }
);