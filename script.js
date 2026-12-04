const apiKey = "0ea2688cbd773e2e378619ab657a0baf";

const weatherDataEle = document.querySelector(".weather-data");
const cityNameEle = document.querySelector("#city-name");
const formEle = document.querySelector("form");
const imgIcon = document.querySelector(".icon");

formEle.addEventListener("submit", (e)=> {
    e.preventDefault();

    const cityValue =  cityNameEle.value;
    console.log(cityValue);

    getWeatherData(cityValue);
});

async function getWeatherData(cityValue) {

    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityValue}&appid=${apiKey}&units=metric`);

    const data = await response.json();
    // console.log(data);

    const temprature = Math.floor(data.main.temp); 
    
    const description = data.weather[0].description;

    const icon = data.weather[0].icon;

    const details = [
        `Feels like: ${Math.floor(data.main.feels_like)}°C`,
        `Humidity: ${data.main.humidity}%`,
        `Wind Speed: ${data.wind.speed}m/s`
    ];

    weatherDataEle.querySelector(".temp").textContent = `${temprature}°C`;
    weatherDataEle.querySelector(".desc").textContent = `${description}`;

    imgIcon.innerHTML = `<img src="https://openweathermap.org/img/wn/${icon}.png" alt="">`;

    weatherDataEle.querySelector(".details").innerHTML = details.map((detail)=>{
        return `<div>${detail}</div>`;
    }).join("");

    }
    
    catch(err) {

        weatherDataEle.querySelector(".temp").textContent = "";
        imgIcon.innerHTML = "";
        weatherDataEle.querySelector(".desc").textContent = "An error occured!";

    }

}
