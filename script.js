const apiKey = "98b9a621328db7c4774a5de68cc3e908";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?&units=metrics&q=";
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");


async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    if(response.status == 404) {
        document.querySelector(".error").style.display ="block";
        document.querySelector(".weather").style.display ="none";
        document.querySelector(".heading").style.display = "none";
        document.querySelector(".start").style.display = "none";
    }
    else {
        var data = await response.json();
   
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp-273.15) + "&deg;C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " Km/h";
    document.querySelector(".cloud").innerHTML = data.weather[0].main;

    
    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display ="none";
    document.querySelector(".heading").style.display = "none";
        document.querySelector(".start").style.display = "none";
        if(data.weather[0].main == "Clouds") {
        weatherIcon.src= "clouds.svg";
    }
    else if(data.weather[0].main == "Clear") {
        weatherIcon.src = "clear.svg";
    }
    else if(data.weather[0].main == "Rain") {
        weatherIcon.src= "rain.svg";
    }
    else if(data.weather[0].main == "Drizzle") {
        weatherIcon.src= "drizzle.svg";
    }
    else if(data.weather[0].main == "Thunderstrom") {
        weatherIcon.src= "thunderstrom.svg";
    }
    else if(data.weather[0].main == "Snow") {
        weatherIcon.src= "snow.svg";
    }
    }
    
}
searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
})
