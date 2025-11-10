document.addEventListener('DOMContentLoaded', () => {
    // 1. DOM Element Selection
    const cityInput = document.getElementById('city-input');
    const searchBtn = document.getElementById('search-btn');
    const weatherInfo = document.getElementById('weather-info');
    const errorMsg = document.getElementById('error-message');

    // 2. Constants for API
    // WARNING: Storing API keys directly in client-side code is a security risk for production apps.
    // For a simple demo/learning project, this is acceptable.
    const API_KEY = 'fb2ebb6ec8cb499dae350439251010';
    const BASE_URL = 'https://api.weatherapi.com/v1/current.json';

    // 3. Function to Fetch Weather Data
    async function fetchWeather(city) {
        // Clear previous error and weather info
        errorMsg.textContent = '';
        weatherInfo.innerHTML = '<p>Loading weather data...</p>';

        // Construct the full API URL
        const url = `${BASE_URL}?key=${API_KEY}&q=${city}&aqi=no`; // aqi=no to simplify data structure

        try {
            const response = await fetch(url);
            const data = await response.json();

            // Check if the API returned an error (e.g., city not found)
            if (data.error) {
                // Throw an error with the message from the API
                throw new Error(`Error: ${data.error.message}`);
            }

            // Data fetched successfully, now render it
            displayWeather(data);

        } catch (error) {
            // Handle network errors or API-specific errors
            console.error('Fetch error:', error);
            weatherInfo.innerHTML = ''; // Clear loading message
            errorMsg.textContent = error.message || 'Could not fetch weather data. Please try again.';
        }
    }

    // 4. Function to Display Weather Data
    function displayWeather(data) {
        const { location, current } = data;

        // Build the HTML content to be injected
        const weatherHtml = `
            <h2>${location.name}, ${location.country}</h2>
            <div class="temp">${current.temp_c}°C</div>
            <div class="condition">
                <img src="${current.condition.icon}" alt="${current.condition.text}">
                ${current.condition.text}
            </div>
            <div class="details">
                <p><strong>Feels Like:</strong> ${current.feelslike_c}°C</p>
                <p><strong>Humidity:</strong> ${current.humidity}%</p>
                <p><strong>Wind:</strong> ${current.wind_kph} kph, ${current.wind_dir}</p>
                <p><strong>Local Time:</strong> ${location.localtime.split(' ')[1]}</p>
            </div>
        `;
        
        weatherInfo.innerHTML = weatherHtml;
    }

    // 5. Event Listeners
    
    // Handler function for search
    function handleSearch() {
        const city = cityInput.value.trim();
        if (city) {
            fetchWeather(city);
        } else {
            errorMsg.textContent = 'Please enter a city name.';
        }
    }

    // On button click
    searchBtn.addEventListener('click', handleSearch);

    // On pressing 'Enter' key in the input field
    cityInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            handleSearch();
        }
    });

    // Initial load for default city (London)
    if (cityInput.value) {
        fetchWeather(cityInput.value);
    }
});