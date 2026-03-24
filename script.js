// https://api.openweathermap.org/data/2.5/weather?q=Tamale&appid=fde539a123ffa4a474dfc5edbf605374&unit=metric
const cityName = document.querySelector(".city");
const tempVal = document.querySelectorAll(".temp");
const humidityVal = document.querySelector(".humidity");
const windVal = document.querySelector(".wind");
const pressure = document.querySelector(".pressure");
const searchInput = document.querySelector(".search-input");
const searchBtn = document.querySelector(".search-btn");
const dataObject = document.querySelector(".data");
const weatherIcon = document.getElementById("sunny");
const forecastTemp = document.querySelectorAll(".forecast");

const apiKey = "fde539a123ffa4a474dfc5edbf605374";
const apiURL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

async function checkWeather(city) {
  const response = await fetch(apiURL + city + `&appid=${apiKey}`);

  if (response.status === 404) {
    document.querySelector(".error").style.display = "block";
    document.querySelector(".display").style.display = "none";
    document.querySelector(".no-item").style.display = "block";
    return;
  }
  const data = await response.json();
  console.log(data);

  cityName.innerHTML = `${data.name}, ${data.sys.country}`;

  humidityVal.innerHTML = data.main.humidity + "%";

  windVal.innerHTML = Math.round(data.wind.speed) * 3.6 + "km/h";

  tempVal.forEach((ele) => {
    ele.innerHTML = Math.round(data.main.temp) + "°c";
  });

  pressure.innerHTML = data.main.pressure + "hPa";

  dataObject.innerHTML = new Date().toDateString();

  if (data.weather[0].main === "Clear") {
    weatherIcon.src = "images/icon-sunny.webp";
  } else if (data.weather[0].main === "Rain") {
    weatherIcon.src = "images/icon-rain.webp";
  } else if (data.weather[0].main === "Clouds") {
    weatherIcon.src = "images/icon-partly-cloudy.webp";
  } else if (data.weather[0].main === "Storm") {
    weatherIcon.src = "images/icon-storm.webp";
  } else if (data.weather[0].main === "Drizzle") {
    weatherIcon.src = "images/icon-drizzle.webp";
  } else if (data.weather[0].main === "Fog") {
    weatherIcon.src = "images/icon-fog.webp";
  }

  document.querySelector(".display").style.display = "block";
  document.querySelector(".error").style.display = "none";
  document.querySelector(".no-item").style.display = "none";
}

// checkWeather(city);

async function dailyForeCast(city) {
  const res = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`);

  const data = await res.json();

  const forecastItem = document.querySelector(".forecast-list");
  forecastItem.innerHTML = "";

  const dailyData = data.list.filter((_, i) => i % 8 === 0);

  dailyData.slice(0, 5).forEach((day) => {
    const date = new Date(day.dt_txt);

    const dayName = date.toLocaleDateString("en-US", {
      weekday: "short",
    });

    let forecastTemp = Math.round(day.main.temp);

    const weatherMain = day.weather[0].main;

    let iconSrc = "images/icon-sunny.webp";

    if (weatherMain === "Clear") iconSrc = "images/icon-sunny.webp";
    else if (weatherMain === "Rain") iconSrc = "images/icon-rain.webp";
    else if (weatherMain === "Clouds") iconSrc = "images/icon-partly-cloudy.webp";
    else if (weatherMain === "Thunderstorm") iconSrc = "images/icon-storm.webp";
    else if (weatherMain === "Drizzle") iconSrc = "images/icon-drizzle.webp";
    else if (weatherMain === "Fog") iconSrc = "images/icon-fog.webp";

    const forecastHTML = `
      <div class="forecast-item">
          <span class="day">${dayName}</span>
          <span class="icon"><img src="${iconSrc}" class="icon-img" /></span>
          <span class="temp">${forecastTemp}°C</span>
      </div>
    `;

    forecastItem.innerHTML += forecastHTML;
  });
}

searchBtn.addEventListener("click", () => {
  checkWeather(searchInput.value);
  dailyForeCast(searchInput.value);
  searchInput.value = "";
});

searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    checkWeather(searchInput.value);
    dailyForeCast(searchInput.value);
    searchInput.value = "";
  }
});

// https://api.openweathermap.org/data/2.5/weather?q={city}&appid={APIkey}
