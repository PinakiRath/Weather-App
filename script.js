const apiKey = "your_api_key_here";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");


  async function checkWeather(city) {
  console.log("Fetching weather for:", city); 

  try {
    const response = await fetch(`${apiUrl}${city}&appid=${apiKey}`);

    if (response.status === 404) {
      console.error("City not found:", city);
      alert("City not found!");
      return;
    }

    const data = await response.json();
    console.log("API response:", data); 

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = Math.round(data.wind.speed * 3.6) + " km/h";


   if (data.weather[0].main == "Clouds") {
  weatherIcon.src = "images/cloud.png";
} else if (data.weather[0].main == "Clear") {
  weatherIcon.src = "images/clear.png";
} else if (data.weather[0].main == "Rain") {
  weatherIcon.src = "images/rain.png";
} else if (data.weather[0].main == "Drizzle") {
  weatherIcon.src = "images/drizzle.png";
} else if (data.weather[0].main == "Mist") {
  weatherIcon.src = "images/mist.png";
} else if (data.weather[0].main == "Snow") {
  weatherIcon.src = "images/snow.png";
}
document.querySelector(".weather").style.display = "block";


  } catch (error) {
    console.error("Error fetching weather:", error);
    alert("Something went wrong. Please try again.");
  }
}

searchBtn.addEventListener("click", () => {
  if (searchBox.value.trim() !== "") {
    checkWeather(searchBox.value);
  }
});

searchBox.addEventListener("keyup", (event) => {
  if (event.key === "Enter" && searchBox.value.trim() !== "") {
    checkWeather(searchBox.value);
  }
});
