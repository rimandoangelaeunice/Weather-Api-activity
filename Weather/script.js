const API_KEY = "c65f86b1c5975db4036f5d5e040e819a";

const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const themeBtn = document.getElementById("theme-btn");

const weatherBox = document.getElementById("weather");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

const cityEl = document.getElementById("city");
const tempEl = document.getElementById("temp");
const iconEl = document.getElementById("icon");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const feelsEl = document.getElementById("feels");
const dateEl = document.getElementById("date");
const forecastEl = document.getElementById("forecast");

/* ---------- THEME ---------- */
if (localStorage.theme === "dark") document.body.classList.add("dark");

themeBtn.onclick = () => {
  document.body.classList.toggle("dark");
  localStorage.theme = document.body.classList.contains("dark") ? "dark" : "light";
};

/* ---------- FETCH WEATHER ---------- */
async function getWeather(city) {
  loading.style.display = "block";
  weatherBox.classList.add("hidden");
  error.textContent = "";

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
    );

    if (!res.ok) throw new Error("City not found");

    const data = await res.json();
    showWeather(data);
    getForecast(city);
  } catch (err) {
    error.textContent = err.message;
  } finally {
    loading.style.display = "none";
  }
}

/* ---------- DISPLAY ---------- */
function showWeather(data) {
  cityEl.textContent = data.name;
  tempEl.textContent = Math.round(data.main.temp) + "°C";
  humidityEl.textContent = data.main.humidity + "%";
  windEl.textContent = (data.wind.speed * 3.6).toFixed(1) + " km/h";
  feelsEl.textContent = Math.round(data.main.feels_like) + "°C";

  iconEl.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  dateEl.textContent = new Date().toDateString();

  weatherBox.classList.remove("hidden");
}

/* ---------- FORECAST ---------- */
async function getForecast(city) {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`
  );

  const data = await res.json();
  forecastEl.innerHTML = "";

  data.list
    .filter(item => item.dt_txt.includes("12:00"))
    .slice(0, 5)
    .forEach(day => {
      forecastEl.innerHTML += `
        <div>
          <p>${new Date(day.dt_txt).toLocaleDateString("en",{weekday:"short"})}</p>
          <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png">
          <p>${Math.round(day.main.temp)}°</p>
        </div>
      `;
    });
}

/* ---------- EVENTS ---------- */
searchBtn.onclick = () => {
  if (cityInput.value.trim()) {
    getWeather(cityInput.value);
    cityInput.value = "";
  }
};

/* ---------- GEOLOCATION ---------- */
navigator.geolocation?.getCurrentPosition(pos => {
  const { latitude, longitude } = pos.coords;
  fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${API_KEY}`
  )
    .then(res => res.json())
    .then(showWeather);
});
