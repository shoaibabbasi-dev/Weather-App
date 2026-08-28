const getWeather = async (lat = 24.8607, lon = 67.0011) => {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code`,
  );
  const data = await response.json();
  const temp = Math.ceil(data.current.temperature_2m);
  const tempUnit = data.current_units.temperature_2m;
  showWeatherDetails(temp, tempUnit);
};

const getCity = document.querySelector("input");
const searchBtn = document.querySelector(".searchBtn");
const inputError = document.querySelector(".inputError");

searchBtn.addEventListener("click", () => {
  const city = getCity.value;
  if (city.trim() === "") {
    inputError.textContent = "Input field required!";
    return;
  }
  searchWeather(city);
  inputError.textContent = "";
});

const searchWeather = async (city) => {
  try {
    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}`,
    );
    if (!res.ok) {
      throw new Error("Something went wrong with the request");
    }
    const data = await res.json();
    if (!data.results || data.results.length === 0) {
      document.querySelector(".temperature").textContent = 0;
      document.querySelector(".location").textContent = "City not found!";
      return;
    }
    getCity.value = "";
    const location = data.results[0];
    const lat = location.latitude;
    const lon = location.longitude;
    const showLocation = document.querySelector(".location");
    if(location.name === location.country){
      showLocation.textContent = `${location.name}`;
    }else{
      showLocation.textContent = `${location.name},  ${location.country}`;
    }
    getWeather(lat, lon);
  } catch (error) {
    console.log(error);
  }
};

getWeather();
const temperature = document.querySelector(".temperature");
const temperatureUnit = document.querySelector(".temp-unit");

const showWeatherDetails = (temp, tempUnit) => {
  temperature.textContent = temp;
  temperatureUnit.textContent = tempUnit;
};
