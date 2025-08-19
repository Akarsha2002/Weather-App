const apiKey = "444f4e3ed619aa92f80fc0488d2f1317";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");
const errorMsg = document.querySelector(".error");
const weatherSection = document.querySelector(".weather");

// response handled by async-await with error handling
async function checkWeather(city) {
  try {
    // response - fetch(url(constant) + city(variable) + `&appid=${apiKey}` )
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if (!response.ok) {
      // if response not ok shows error
      throw new Error("Invalid city name. Try again!");
    }

    // process wait until response convert to json() and moved to data
    let data = await response.json();

    // DOM Manipulation
    document.querySelector(".temperature").innerHTML =
      Math.round(data.main.temp) + "°C";
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".windspeed").innerHTML = data.wind.speed + " km/h";

    // switch approach for assigning image
    switch (data.weather[0].main) {
      case "Clouds":
        weatherIcon.src = "./assets/images/clouds.png";
        break;

      case "Clear":
        weatherIcon.src = "./assets/images/clear.png";
        break;

      case "Rain":
        weatherIcon.src = "./assets/images/rain.png";
        break;

      case "Drizzle":
        weatherIcon.src = "./assets/images/drizzle.png";
        break;

      case "Mist":
        weatherIcon.src = "./assets/images/mist.png";
        break;

      case "Snow":
        weatherIcon.src = "./assets/images/snow.png";
        break;

      default:
        weatherIcon.src = "./assets/images/rain.png";
        break;
    }

    weatherSection.style.display = "block";
    errorMsg.innerText = "";
  } catch (error) {
    errorMsg.innerText = error.message;
    errorMsg.style.display = "block";
    weatherSection.style.display = "none";
  }
}

// Two eventListeners
// 1. for search Button
searchBtn.addEventListener("click", () => {
  checkWeather(searchBox.value.trim());
});

// 2. searchBox
searchBox.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    checkWeather(searchBox.value.trim());
  }
});
