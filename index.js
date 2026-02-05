const cityInput = document.getElementById("city-input");
const getWeatherBtn = document.getElementById("get-weather");
const cityEl = document.getElementById("city");
const tempEl = document.getElementById("temp");
const descEl = document.getElementById("desc");
const iconEl = document.getElementById("icon");
const loadingEl = document.getElementById("loading");

function getWeather() {
  const city = cityInput.value.trim();
  if (!city) return alert("Enter a city name");

  // Clear previous result
  cityEl.textContent = "";
  tempEl.textContent = "";
  descEl.textContent = "";
  iconEl.style.display = "none";

  loadingEl.style.display = "block";

  fetch(`https://wttr.in/${city}?format=j1`)
    .then(res => res.json())
    .then(data => {
      loadingEl.style.display = "none";

      const current = data.current_condition[0];
      cityEl.textContent = city.charAt(0).toUpperCase() + city.slice(1);
      tempEl.textContent = `Temperature: ${current.temp_C} °C`;
      descEl.textContent = `Weather: ${current.weatherDesc[0].value}`;

      // Show basic icons
      const desc = current.weatherDesc[0].value.toLowerCase();
      let icon = "";
      if (desc.includes("sun") || desc.includes("clear")) icon = "☀️";
      else if (desc.includes("cloud")) icon = "☁️";
      else if (desc.includes("rain") || desc.includes("shower")) icon = "🌧️";
      else if (desc.includes("snow")) icon = "❄️";
      else icon = "🌡️";

      iconEl.textContent = icon;
      iconEl.style.display = "block";
    })
    .catch(err => {
      loadingEl.style.display = "none";
      alert("Error fetching weather");
    });
}

// Button click
getWeatherBtn.addEventListener("click", getWeather);

// Enter key support
cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") getWeather();
});
