// fetch("fda7d92d47492e7903bccbcfeb44f6e0")
let form = document.querySelector(".EnterWeather")
let input = document.querySelector(".input")
let card = document.querySelector(".card")
const key = "fda7d92d47492e7903bccbcfeb44f6e0";

form.addEventListener("submit",async function(e) {
    e.preventDefault()
    let city = input.value
    if (city) {
        try {
            const weatherData = await getWeatherData(city);
            displayWeatherInfo(weatherData);
        } catch (error) {
            console.log(error);
            displayError(error)
            
        }
    } else { 
        displayError("Please Enter a city")
    }
})


async function getWeatherData(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}`
    const response = await fetch(apiUrl);
    if (!response.ok) {
        throw new Error("Could not fetch the data");
    } 
    return await response.json()
    
}
function displayWeatherInfo(data) {
    console.log(data);
    
    const {name: city,
        main:{temp, humidity},
        weather:[{description, id}]
    } = data
        
    card.textContent = ""
    card.style.display = "flex";

    
// <h2 class="cityName">Surat</h2>
let cityDisplay = document.createElement("p");
cityDisplay.className = "cityName";
cityDisplay.textContent = city;
card.appendChild(cityDisplay);

// <h2 class="degree">90°</h2>
let degree = document.createElement("h2");
degree.className = "degree";
degree.textContent =   `${(temp-273.15).toFixed(1)}°c`;
card.appendChild(degree);

// <p class="humidity">Humidity: 75%</p>
let humidityDisplay = document.createElement("p");
humidityDisplay.className = "humidity";
humidityDisplay.textContent = `${humidity}%`;
card.appendChild(humidityDisplay);

// <p class="Clear">Clear Skies</p>
let clear = document.createElement("p");
clear.className = "Clear";
clear.textContent = description;
card.appendChild(clear);

// <p class="Emoji">☀️</p>
let emoji = document.createElement("p");
emoji.className = "Emoji";
emoji.textContent = getWeatherEmoji(id);
card.appendChild(emoji);

    
}
function getWeatherEmoji(weatherId) {
    switch (true) {

        // Thunderstorm (2xx)
        case (weatherId >= 200 && weatherId <= 232):
            return "⛈️";

        // Drizzle (3xx)
        case (weatherId >= 300 && weatherId <= 321):
            return "🌦️";

        // Rain (5xx)
        case (weatherId >= 500 && weatherId <= 531):
            return "🌧️";

        // Snow (6xx)
        case (weatherId >= 600 && weatherId <= 622):
            return "❄️";

        // Atmosphere (Mist, Smoke, Fog, Dust, etc.) (7xx)
        case (weatherId >= 700 && weatherId <= 781):
            return "🌫️";

        // Clear (800)
        case (weatherId === 800):
            return "☀️";

        // Few / Scattered / Broken / Overcast Clouds (801–804)
        case (weatherId >= 801 && weatherId <= 804):
            return "☁️";

        default:
            return "❓";
}

    
}
function displayError(message) {
    const errorDisplay = document.createElement("p")
    errorDisplay.textContent = message;
    errorDisplay.classList.add("err")

    card.textContent = "";
    card.style.display = "flex"
    card.appendChild(errorDisplay)
    
    
}

