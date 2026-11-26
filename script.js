const searchBar = document.getElementById("search-bar");
const searchinput = document.getElementById("search-input");

searchBar.addEventListener("submit", function(event){
    event.preventDefault();

    const city = searchinput.value;
    getWeather(city);
});

async function getWeather(city) {
    try{
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

        const response = await fetch(url);

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("weather-card").classList.remove("hidden");

        const tempElement = document.getElementById("temp-p");
        const placeElement = document.getElementById("place");
        const typeElement = document.getElementById("temp-type");
        const humElement = document.getElementById("hum");
        const windElement = document.getElementById("wind");
        const feelElement = document.getElementById("feel");
        const iconElement = document.getElementById("icon");

        tempElement.textContent = Math.round(data.main.temp) + "°C";
        placeElement.textContent = data.name + ", " + data.sys.country;
        typeElement.textContent = data.weather[0].description;
        humElement.textContent = data.main.humidity + "%";
        windElement.textContent = data.wind.speed + " km/h";
        feelElement.textContent = Math.round(data.main.feels_like) + "°C";

        const iconCode = data.weather[0].icon;
        iconElement.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    }
    catch(error){
        console.error("Error:", error.message);
    }
}