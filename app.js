const MOCK_WEATHER = {
  sunny: {
    location: "San Francisco, USA",
    temp: 24,
    description: "Clear Sunny Skies",
    feelsLike: 25,
    humidity: 45,
    wind: 12,
    uv: "Low (2)",
    theme: "sunny",
    forecast: [
      { day: "Tue", icon: "sunny", max: 26, min: 16 },
      { day: "Wed", icon: "cloudy", max: 23, min: 15 },
      { day: "Thu", icon: "sunny", max: 27, min: 17 },
      { day: "Fri", icon: "sunny", max: 28, min: 18 },
      { day: "Sat", icon: "rainy", max: 19, min: 12 }
    ]
  },
  rainy: {
    location: "London, UK",
    temp: 14,
    description: "Moderate Continuous Rain",
    feelsLike: 12,
    humidity: 92,
    wind: 24,
    uv: "Very Low (1)",
    theme: "rainy",
    forecast: [
      { day: "Tue", icon: "rainy", max: 15, min: 11 },
      { day: "Wed", icon: "stormy", max: 13, min: 9 },
      { day: "Thu", icon: "rainy", max: 14, min: 10 },
      { day: "Fri", icon: "cloudy", max: 16, min: 12 },
      { day: "Sat", icon: "sunny", max: 20, min: 13 }
    ]
  },
  snowy: {
    location: "Oslo, Norway",
    temp: -3,
    description: "Light Powdery Snow",
    feelsLike: -7,
    humidity: 80,
    wind: 8,
    uv: "Very Low (0)",
    theme: "snowy",
    forecast: [
      { day: "Tue", icon: "snowy", max: -1, min: -5 },
      { day: "Wed", icon: "snowy", max: -2, min: -6 },
      { day: "Thu", icon: "cloudy", max: 1, min: -3 },
      { day: "Fri", icon: "sunny", max: 2, min: -2 },
      { day: "Sat", icon: "snowy", max: -4, min: -8 }
    ]
  },
  stormy: {
    location: "Miami, USA",
    temp: 28,
    description: "Severe Thunderstorms",
    feelsLike: 32,
    humidity: 88,
    wind: 45,
    uv: "Medium (4)",
    theme: "stormy",
    forecast: [
      { day: "Tue", icon: "stormy", max: 29, min: 24 },
      { day: "Wed", icon: "rainy", max: 26, min: 22 },
      { day: "Thu", icon: "cloudy", max: 28, min: 23 },
      { day: "Fri", icon: "sunny", max: 31, min: 25 },
      { day: "Sat", icon: "stormy", max: 27, min: 23 }
    ]
  },
  cloudy: {
    location: "Paris, France",
    temp: 18,
    description: "Overcast Clouds",
    feelsLike: 18,
    humidity: 70,
    wind: 15,
    uv: "Low (2)",
    theme: "cloudy",
    forecast: [
      { day: "Tue", icon: "cloudy", max: 19, min: 14 },
      { day: "Wed", icon: "sunny", max: 22, min: 15 },
      { day: "Thu", icon: "rainy", max: 17, min: 12 },
      { day: "Fri", icon: "cloudy", max: 19, min: 13 },
      { day: "Sat", icon: "sunny", max: 23, min: 14 }
    ]
  }
};
// ==========================================
// 2. SVG ICON DICTIONARY
// ==========================================
// Instead of requesting external image files which can slow down page loading
// and look pixelated, we use crisp vector SVGs inline.
const SVG_ICONS = {
  sunny: `
    <svg class="weather-svg animated" viewBox="0 0 64 64">
      <circle class="sun-rotate" cx="32" cy="32" r="12" fill="var(--sun-color)"></circle>
      <g stroke="var(--sun-color)" stroke-width="3" stroke-linecap="round" class="sun-rotate">
        <line x1="32" y1="12" x2="32" y2="4"></line>
        <line x1="32" y1="52" x2="32" y2="60"></line>
        <line x1="12" y1="32" x2="4" y2="32"></line>
        <line x1="52" y1="32" x2="60" y2="32"></line>
        <line x1="17.86" y1="17.86" x2="12.2" y2="12.2"></line>
        <line x1="46.14" y1="46.14" x2="51.8" y2="51.8"></line>
        <line x1="17.86" y1="46.14" x2="12.2" y2="51.8"></line>
        <line x1="46.14" y1="17.86" x2="51.8" y2="12.2"></line>
      </g>
    </svg>`,
  cloudy: `
    <svg class="weather-svg animated" viewBox="0 0 64 64">
      <path class="cloud-float" d="M46 36a10 10 0 0 0-7.9-3.87 11 11 0 0 0-20.2-2.13A12 12 0 0 0 8 42c0 6.63 5.37 12 12 12h26a10 10 0 0 0 0-20z" fill="var(--cloud-color)"></path>
    </svg>`,
  rainy: `
    <svg class="weather-svg animated" viewBox="0 0 64 64">
      <path class="cloud-float" d="M46 32a10 10 0 0 0-7.9-3.87 11 11 0 0 0-20.2-2.13A12 12 0 0 0 8 38c0 6.63 5.37 12 12 12h26a10 10 0 0 0 0-20z" fill="var(--cloud-color)"></path>
      <g stroke="var(--rain-color)" stroke-width="3" stroke-linecap="round">
        <line class="rain-drop" x1="20" y1="52" x2="16" y2="58"></line>
        <line class="rain-drop" x1="32" y1="52" x2="28" y2="58"></line>
        <line class="rain-drop" x1="44" y1="52" x2="40" y2="58"></line>
      </g>
    </svg>`,
  snowy: `
    <svg class="weather-svg animated" viewBox="0 0 64 64">
      <path class="cloud-float" d="M46 32a10 10 0 0 0-7.9-3.87 11 11 0 0 0-20.2-2.13A12 12 0 0 0 8 38c0 6.63 5.37 12 12 12h26a10 10 0 0 0 0-20z" fill="var(--cloud-color)"></path>
      <g stroke="var(--snow-color)" stroke-width="2" stroke-linecap="round">
        <line x1="20" y1="53" x2="20" y2="57"></line><line x1="18" y1="55" x2="22" y2="55"></line>
        <line x1="32" y1="53" x2="32" y2="57"></line><line x1="30" y1="55" x2="34" y2="55"></line>
        <line x1="44" y1="53" x2="44" y2="57"></line><line x1="42" y1="55" x2="46" y2="55"></line>
      </g>
    </svg>`,
  stormy: `
    <svg class="weather-svg animated" viewBox="0 0 64 64">
      <path class="cloud-float" d="M46 32a10 10 0 0 0-7.9-3.87 11 11 0 0 0-20.2-2.13A12 12 0 0 0 8 38c0 6.63 5.37 12 12 12h26a10 10 0 0 0 0-20z" fill="var(--cloud-color)"></path>
      <polygon class="rain-drop" points="26,50 18,58 24,58 20,64 30,54 24,54" fill="var(--lightning-color)"></polygon>
    </svg>`
};
// Weather codes mapped to readable states and specific icons based on WMO standards.
// Open-Meteo returns codes like 0 (clear sky), 51 (drizzle), 61 (rain), 71 (snow), 95 (thunderstorm).
function mapWmoCode(code) {
  if (code === 0 || code === 1) return { desc: "Clear Sky", icon: "sunny", theme: "sunny" };
  if (code === 2 || code === 3) return { desc: "Partly Cloudy", icon: "cloudy", theme: "cloudy" };
  if (code >= 45 && code <= 48) return { desc: "Foggy Skies", icon: "cloudy", theme: "cloudy" };
  if (code >= 51 && code <= 67) return { desc: "Rainy Weather", icon: "rainy", theme: "rainy" };
  if (code >= 71 && code <= 86) return { desc: "Snowing", icon: "snowy", theme: "snowy" };
  if (code >= 95) return { desc: "Thunderstorm", icon: "stormy", theme: "stormy" };
  return { desc: "Overcast", icon: "cloudy", theme: "cloudy" };
}
// ==========================================
// 3. CORE ASYNC FUNCTIONS (APIs)
// ==========================================
/**
 * STEP A: Fetch Coordinates by City Name
 * 
 * CONCEPT - Async/Await & Fetch:
 * Making a request to a website is asynchronous—meaning it takes time, and we don't
 * want the browser to freeze. 'async' tags this function as async.
 * 'await' tells JavaScript: "pause execution on this line until the server answers,
 * then save the result in the variable and move to the next line."
 */
async function fetchCoordinates(city) {
  // We clean up the search query to handle spaces (e.g. "New York" becomes "New%20York")
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
  try {
    // 1. Await the fetch command. Fetch returns a "Promise" containing the HTTP response.
    const response = await fetch(url);
    
    // Check if the response was successful (status code 200-299)
    if (!response.ok) {
      throw new Error(`Geocoding server error: ${response.status}`);
    }
    // 2. Parse the body. The HTTP response is raw bytes. .json() tells the browser to convert it into a JS object.
    const data = await response.json();
    // 3. Validate results. Open-Meteo returns a 'results' array. If empty, the city wasn't found.
    if (!data.results || data.results.length === 0) {
      throw new Error(`We couldn't find "${city}". Please check the spelling.`);
    }
    // 4. Return the latitude, longitude, and formatted name of the top search result.
    const result = data.results[0];
    return {
      lat: result.latitude,
      lon: result.longitude,
      name: `${result.name}, ${result.country_code.toUpperCase()}`
    };
  } catch (error) {
    // Re-throw the error to be caught by our UI controller
    throw error;
  }
}
/**
 * STEP B: Fetch Weather Data using Coordinates
 */
async function fetchWeatherData(lat, lon) {
  // We query current conditions, relative humidity, wind speed, apparent temp, and daily forecasts.
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relativehumidity_2m,apparent_temperature&daily=weathercode,temperature_2m_max,temperature_2m_min,uv_index_max&timezone=auto`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Weather forecast server error: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
}
// ==========================================
// 4. THE UI UPDATE SYSTEM (DOM Manipulation)
// ==========================================
/**
 * Updates the screen with coordinates and weather metrics.
 */
function updateUI(locationName, apiData) {
  const current = apiData.current_weather;
  const mapped = mapWmoCode(current.weathercode);
  
  // Extract index metrics from arrays
  // Open-Meteo splits current coordinates and hourly ranges. We pick the corresponding hour index.
  const currentHourIndex = new Date().getHours();
  const humidity = apiData.hourly.relativehumidity_2m[currentHourIndex] || 50;
  const feelsLike = Math.round(apiData.hourly.apparent_temperature[currentHourIndex]) || Math.round(current.temperature);
  const uvIndexMax = Math.round(apiData.daily.uv_index_max[0]) || 0;
  // Render main text details
  document.getElementById("location-name").textContent = locationName;
  document.getElementById("temp-display").innerHTML = `${Math.round(current.temperature)}<span class="unit">°C</span>`;
  document.getElementById("condition-desc").textContent = mapped.desc;
  document.getElementById("feels-like-val").textContent = `${feelsLike}°C`;
  document.getElementById("humidity-val").textContent = `${humidity}%`;
  document.getElementById("wind-val").textContent = `${Math.round(current.windspeed)} km/h`;
  
  // Format UV index
  let uvText = "Low";
  if (uvIndexMax >= 3 && uvIndexMax <= 5) uvText = "Medium";
  if (uvIndexMax >= 6 && uvIndexMax <= 7) uvText = "High";
  if (uvIndexMax >= 8) uvText = "Very High";
  document.getElementById("uv-val").textContent = `${uvText} (${uvIndexMax})`;
  // Update visual background theme on body
  document.body.className = `theme-${mapped.theme}`;
  // Replace weather SVG icon
  const iconContainer = document.getElementById("weather-icon-container");
  iconContainer.innerHTML = SVG_ICONS[mapped.theme] || SVG_ICONS.sunny;
  // Render 5-Day Forecast Grid
  const forecastContainer = document.getElementById("forecast-container");
  forecastContainer.innerHTML = ""; // Empty placeholders
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  
  for (let i = 1; i <= 5; i++) {
    // Generate dates dynamically
    const date = new Date();
    date.setDate(date.getDate() + i);
    const dayName = weekdays[date.getDay()];
    const maxTemp = Math.round(apiData.daily.temperature_2m_max[i]);
    const minTemp = Math.round(apiData.daily.temperature_2m_min[i]);
    const forecastWmo = apiData.daily.weathercode[i];
    const forecastMapped = mapWmoCode(forecastWmo);
    
    // Choose static emoji for simplified forecast cards
    let emoji = "☀️";
    if (forecastMapped.theme === "cloudy") emoji = "☁️";
    if (forecastMapped.theme === "rainy") emoji = "🌧️";
    if (forecastMapped.theme === "snowy") emoji = "❄️";
    if (forecastMapped.theme === "stormy") emoji = "⚡";
    const card = document.createElement("div");
    card.className = "forecast-card";
    card.innerHTML = `
      <span class="forecast-day">${dayName}</span>
      <div class="forecast-icon" style="font-size:24px;">${emoji}</div>
      <div class="forecast-temp">
        <span class="temp-max">${maxTemp}°</span>
        <span class="temp-min">${minTemp}°</span>
      </div>
    `;
    forecastContainer.appendChild(card);
  }
  // Update date header
  const options = { weekday: 'long', month: 'short', day: 'numeric' };
  document.getElementById("current-date").textContent = new Date().toLocaleDateString('en-US', options);
}
/**
 * Offline Mock UI update helper
 */
function updateMockUI(themeKey) {
  const data = MOCK_WEATHER[themeKey];
  if (!data) return;
  document.getElementById("location-name").textContent = data.location;
  document.getElementById("temp-display").innerHTML = `${data.temp}<span class="unit">°C</span>`;
  document.getElementById("condition-desc").textContent = data.description;
  document.getElementById("feels-like-val").textContent = `${data.feelsLike}°C`;
  document.getElementById("humidity-val").textContent = `${data.humidity}%`;
  document.getElementById("wind-val").textContent = `${data.wind} km/h`;
  document.getElementById("uv-val").textContent = data.uv;
  document.body.className = `theme-${data.theme}`;
  document.getElementById("weather-icon-container").innerHTML = SVG_ICONS[data.theme] || SVG_ICONS.sunny;
  const forecastContainer = document.getElementById("forecast-container");
  forecastContainer.innerHTML = "";
  
  data.forecast.forEach(item => {
    let emoji = "☀️";
    if (item.icon === "cloudy") emoji = "☁️";
    if (item.icon === "rainy") emoji = "🌧️";
    if (item.icon === "snowy") emoji = "❄️";
    if (item.icon === "stormy") emoji = "⚡";
    const card = document.createElement("div");
    card.className = "forecast-card";
    card.innerHTML = `
      <span class="forecast-day">${item.day}</span>
      <div class="forecast-icon" style="font-size:24px;">${emoji}</div>
      <div class="forecast-temp">
        <span class="temp-max">${item.max}°</span>
        <span class="temp-min">${item.min}°</span>
      </div>
    `;
    forecastContainer.appendChild(card);
  });
}
// ==========================================
// 5. MAIN EVENT CONTROLLER (Wiring elements)
// ==========================================
const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const geoBtn = document.getElementById("geo-btn");
const loadingOverlay = document.getElementById("loading-overlay");
// Toggle dynamic loaders
function showLoader(visible) {
  if (visible) {
    loadingOverlay.classList.remove("hidden");
  } else {
    loadingOverlay.classList.add("hidden");
  }
}
// Core weather workflow
async function handleSearch() {
  const query = cityInput.value.trim();
  if (query === "") return;
  showLoader(true);
  try {
    // Step 1: get coordinates
    const location = await fetchCoordinates(query);
    
    // Step 2: fetch weather with coordinates
    const weather = await fetchWeatherData(location.lat, location.lon);
    
    // Step 3: update ui elements
    updateUI(location.name, weather);
    // Deactivate simulator buttons since we are showing live data
    document.querySelectorAll(".dev-btn").forEach(btn => btn.classList.remove("active"));
  } catch (error) {
    alert(`Weather Search Failed: ${error.message}`);
  } finally {
    showLoader(false);
  }
}
// Geolocation workflow
function handleGeolocation() {
  // Check if browser supports GPS readings
  if (!navigator.geolocation) {
    alert("Geolocation is not supported by your browser.");
    return;
  }
  showLoader(true);
  
  // Ask browser coordinates. This prompts permission box to user.
  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      
      try {
        const weather = await fetchWeatherData(lat, lon);
        // Display location coordinates if specific city name isn't fetched
        updateUI("Your Location", weather);
        document.querySelectorAll(".dev-btn").forEach(btn => btn.classList.remove("active"));
      } catch (error) {
        alert(`Failed to load weather: ${error.message}`);
      } finally {
        showLoader(false);
      }
    },
    (error) => {
      showLoader(false);
      // Detail error messages
      switch (error.code) {
        case error.PERMISSION_DENIED:
          alert("Location request was denied. Please search for cities manually.");
          break;
        case error.POSITION_UNAVAILABLE:
          alert("Location information is currently unavailable.");
          break;
        case error.TIMEOUT:
          alert("The location request timed out.");
          break;
        default:
          alert("An unknown geolocation error occurred.");
      }
    }
  );
}
// ==========================================
// 6. INITIALIZATION & SETUP
// ==========================================
// Click button
searchBtn.addEventListener("click", handleSearch);
// Press Enter inside Input
cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleSearch();
  }
});
// GPS button
geoBtn.addEventListener("click", handleGeolocation);
// Dev theme simulator click handlers
document.querySelectorAll(".dev-btn").forEach(btn => {
  btn.addEventListener("click", (e) => {
    // Mark clicked button active
    document.querySelectorAll(".dev-btn").forEach(b => b.classList.remove("active"));
    e.target.classList.add("active");
    
    // Trigger mock update
    const selectedTheme = e.target.getAttribute("data-theme");
    updateMockUI(selectedTheme);
  });
});
// Automatically trigger Geolocation on page load to greet user,
// or fallback to Sunny mock theme.
window.addEventListener("load", () => {
  // Default load to Sunny mock UI to ensure page is immediately beautiful
  updateMockUI("sunny");
  
  // Proactively attempt Geolocation
  navigator.permissions && navigator.permissions.query({ name: 'geolocation' })
    .then(result => {
      if (result.state === 'granted') {
        handleGeolocation();
      }
    });
});
