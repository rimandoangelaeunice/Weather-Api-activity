

# 🌦️ Weather App v2

**Using OpenWeatherMap API**

## 📌 Project Overview

Weather App v2 is a responsive web application that allows users to search for real-time weather information and a 5-day forecast for any city worldwide. The application uses the **OpenWeatherMap API** and is built with **HTML, CSS, and JavaScript**, following proper API usage, async/await fetching, DOM manipulation, and error handling practices.

---

## 1. Base URL

The main API root used in this project is:

```
https://api.openweathermap.org/data/2.5/
```

---

## 2. Endpoints Used

The following endpoints are used in this project:

1. **Current Weather Data**

```
/weather
```

2. **5-Day / 3-Hour Forecast**

```
/forecast
```

3. **Geolocation Weather**

```
/weather?lat={lat}&lon={lon}
```

---

## 3. Required Parameters

The API requests require the following parameters:

* `q` – City name (e.g., Manila)
* `lat` – Latitude (for geolocation)
* `lon` – Longitude (for geolocation)
* `units` – Metric (Celsius)
* `appid` – API key

---

## 4. Authentication

✔ **API Key Authentication**

The OpenWeatherMap API requires an API key for all requests.

---

## 5. Sample JSON Response (Used Fields Only)

```json
{
  "name": "Manila",
  "main": {
    "temp": 30.5,
    "feels_like": 34.2,
    "humidity": 70
  },
  "wind": {
    "speed": 4.5
  },
  "weather": [
    {
      "icon": "01d"
    }
  ]
}
```

---

## 6. Fetch the Data (JavaScript)

```javascript
async function getWeather(city) {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
  );
  const data = await res.json();
  showWeather(data);
}
```

The project uses **async/await** to handle API requests efficiently.

---

## 7. Display in HTML (DOM)

Weather data is displayed using:

* Cards (weather container)
* Text elements
* Icons (weather icons from OpenWeather)
* Forecast list (5-day forecast)

---

## 8. Error Handling

The application handles the following errors:

✔ No results found (city not found)
✔ Invalid input
✔ Failed API call
✔ Loading message while fetching data

---

## 9. Input Validation

The application includes:

* Empty input check
* Auto-trim whitespace
* Button disabled while loading
* Invalid city name handling

---

## 10. Loading State

A **“Loading weather…”** message is displayed while data is being fetched.

---

## 11. Responsive Design

The website is fully responsive and works on:
✔ Desktop browsers
✔ Mobile screens

---

## 12. Comments in Code

The code includes:

* Function explanations
* API call comments
* DOM manipulation comments

---

## 13. File Requirements

This project contains **exactly three files**:

```
1. index.html
2. style.css
3. script.js
```

✔ No inline CSS
✔ No inline JavaScript

---

## 14. Code Organization

✔ Uses functions
✔ Separate API logic and DOM logic
✔ No duplicated code

---

## 15. UI Requirements

The interface includes:

✔ Search bar
✔ Buttons (Search & Dark Mode Toggle)
✔ Results container
✔ Error message container
✔ Footer credit (OpenWeatherMap API)

---

## 16. API Key Security

⚠ **Important Note**

For academic purposes:

* The API key should be stored in a separate `config.js` file
* The key should not be committed to GitHub
* A placeholder should be used:

```javascript
const API_KEY = "YOUR_API_KEY_HERE";
```

---

## 17. GitHub Requirements

✔ GitHub repository created
✔ Code pushed with commits
✔ README.md included
✔ Instructions provided

---

## 18. Demo Video Requirements

The demo video must show:

✔ Website UI
✔ API request working
✔ Input and output
✔ Error handling
✔ GitHub repository
✔ Code explanation

---

## 19. CSS Requirements

The project includes:

✔ Card layout
✔ Responsive images
✔ Hover effects
✔ Custom color theme
✔ Dark mode toggle

---

## ▶️ How to Run the Project

1. Download or clone the repository
2. Open `index.html` in a web browser
3. Enter a city name and click the search button

---

## 🔗 API Credits

Weather data provided by **OpenWeatherMap API**
[https://openweathermap.org/](https://openweathermap.org/)

---

