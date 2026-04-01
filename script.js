async function getWeather(cityInput = null) {
  const city = cityInput || document.getElementById("cityInput").value;

  const apiKey = "d2c0f6e3932841d6a5043222260104";
  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

  const loader = document.getElementById("loader");
  loader.style.display = "block";

  try {
    const response = await fetch(url);
    const data = await response.json();

    loader.style.display = "none";

    if (data.error) {
      document.getElementById("weatherResult").innerHTML = data.error.message;
      return;
    }

    const condition = data.current.condition.text.toLowerCase();

    // 🌤️ ICON
    document.getElementById("weatherIcon").src = data.current.condition.icon;

    // 🎨 Dynamic Background
    if (condition.includes("sun") || condition.includes("clear")) {
      document.body.style.background = "#f7b733";
    } else if (condition.includes("rain")) {
      document.body.style.background = "#4e54c8";
    } else if (condition.includes("cloud")) {
      document.body.style.background = "#757f9a";
    }

    document.getElementById("weatherResult").innerHTML = `
      <h2>${data.location.name}</h2>
      <p>${data.current.temp_c}°C</p>
      <p>${data.current.condition.text}</p>
    `;

  } catch (error) {
    loader.style.display = "none";
    document.getElementById("weatherResult").innerHTML = "Error fetching data";
  }
}

// 📍 Auto Location
function getLocationWeather() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition((position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      getWeather(`${lat},${lon}`);
    });
  }
}

getLocationWeather();