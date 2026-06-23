const apiKey = "YOUR_API_KEY";

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {

    const city = document.getElementById("city").value;

    getWeather(city);

});

async function getWeather(city){

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response = await fetch(url);

        const data = await response.json();

        if(data.cod == "404"){

            alert("City not found!");

            return;

        }

        document.getElementById("temperature").innerHTML =
        Math.round(data.main.temp)+"°C";

        document.getElementById("cityName").innerHTML =
        data.name;

        document.getElementById("description").innerHTML =
        data.weather[0].description;

        document.getElementById("humidity").innerHTML =
        data.main.humidity+"%";

        document.getElementById("wind").innerHTML =
        data.wind.speed+" km/h";

        document.getElementById("feels").innerHTML =
        Math.round(data.main.feels_like)+"°C";

        document.getElementById("visibility").innerHTML =
        (data.visibility/1000)+" km";

        document.getElementById("weatherIcon").src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    }

    catch(error){

        alert("Something went wrong!");

    }

}