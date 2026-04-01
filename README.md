# 🌤️ Weather App

A simple and clean weather application built with **JavaScript**, **Bootstrap**, and the **Open-Meteo API**.

## 🚀 Features

* 🔍 Search weather by city name
* 🌡️ Display current temperature
* 📅 **7-day weather forecast (min/max temperature)**
* 🌤️ Dynamic weather icons based on conditions
* ⚠️ Input validation with user-friendly feedback
* 📱 Responsive design with Bootstrap
* ⌨️ Press "Enter" to search

---

## 🛠️ Technologies Used

* HTML5
* CSS3 (with Bootstrap 5)
* JavaScript (ES6 modules)
* Open-Meteo API (free weather data)

---

## 📂 Project Structure

```
weather-app/
│
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── main.js
│   ├── config.js
│   ├── api/
│   │   └── weatherApi.js
│   ├── ui/
│   │   └── render.js
│   └── utils/
│       └── helpers.js
└── assets/
```

---

## ⚙️ How It Works

1. User enters a city name
2. App fetches coordinates using Open-Meteo Geocoding API
3. Weather data is retrieved using latitude and longitude
4. The app displays:

   * Current weather
   * **7-day forecast with min/max temperatures and icons**
5. UI updates dynamically

---

## ▶️ Getting Started

1. Clone or download the project
2. Open the folder in **VS Code**
3. Run `index.html` using **Live Server** (recommended)
4. Enter a city and click **Search**

---

## ⚠️ Notes

* The app uses a free API → no API key required
* City names may return different results depending on language
* Internet connection required

Security considerations:
- No API key required (Open-Meteo)
- Input validation implemented
- No sensitive data stored or transmitted

---

## ⚠️ Error Handling

The application includes basic error handling to improve user experience and prevent invalid operations.

### ✅ Input Validation

* Prevents empty or invalid searches
* Blocks numeric-only input (e.g. "123")
* Displays a visual error message
* Highlights the input field using Bootstrap validation styles

### 🌐 API Error Handling

* Handles cases where:

  * The city is not found
  * The API does not return valid data
  * Network issues occur

### 💬 User Feedback

* Shows a friendly error message instead of breaking the UI
* Displays a loading state while fetching data

### 🛠️ Example

```js
if (!city || !/^[\p{L}\s-]+$/u.test(city)) {
  showError("Enter a valid city name");
  return;
}

try {
  const data = await getWeather(city);
  renderWeather(data);
} catch (error) {
  renderWeather(null);
}
```

---

This ensures the app remains stable and user-friendly even in edge cases.

---

## 💡 Future Improvements

* 🌍 Multiple city suggestions (autocomplete)
* 📍 Geolocation support
* 🎨 Animated weather icons
* 🌙 Dark mode
* 📊 Charts for temperature trends

---

## 👨‍💻 Author

Created as a learning project to practice JavaScript, APIs, and UI design with the help of AI.

---

## 📄 License

This project is open-source and free to use.
