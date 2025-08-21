let useFahrenheit = false;

function toggleUnit() {
  useFahrenheit = document.getElementById("unitToggle").checked;
  getWeather(); // Refresh weather in new unit
}

async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const apiKey = "7eff93e691fe65124ddb1070d561f53e"; // <-- Replace with your OpenWeatherMap key
  const units = useFahrenheit ? "imperial" : "metric";
  const symbol = useFahrenheit ? "°F" : "°C";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=${units}`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod === 200) {
      // Time and sky logic
      const currentTime = new Date(data.dt * 1000).getHours();
      const isDayTime = currentTime >= 6 && currentTime <= 18;

      // Sun or Moon
      const sky = document.getElementById("skyObject");
      sky.className = "sky-object " + (isDayTime ? "sun" : "moon");

      // Night mode with stars
      document.body.classList.remove("night");
      document.querySelectorAll(".star").forEach(el => el.remove());
      if (!isDayTime) {
        document.body.classList.add("night");
        for (let i = 0; i < 50; i++) {
          const star = document.createElement("div");
          star.className = "star";
          star.style.top = `${Math.random() * window.innerHeight}px`;
          star.style.left = `${Math.random() * window.innerWidth}px`;
          document.body.appendChild(star);
        }
      }

      // Weather display
      const iconCode = data.weather[0].icon;
      const iconUrl = `http://openweathermap.org/img/wn/${iconCode}@2x.png`;

      const result = `
        <p><strong>${data.name}</strong></p>
        <img src="${iconUrl}" class="weather-icon" alt="Weather Icon" />
        <p>Temperature: ${data.main.temp}${symbol}</p>
        <p>Weather: ${data.weather[0].description}</p>
      `;
      document.getElementById("weatherResult").innerHTML = result;
    } else {
      document.getElementById("weatherResult").innerHTML = "City not found!";
    }
  } catch (error) {
    document.getElementById("weatherResult").innerHTML = "Error fetching data.";
  }
}
