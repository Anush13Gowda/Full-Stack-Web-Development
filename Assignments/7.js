async function getWeather(){

const city = document.getElementById("cityInput").value;

const loading = document.getElementById("loading");
const error = document.getElementById("error");
const result = document.getElementById("weatherResult");

loading.textContent = "Loading...";
error.textContent = "";
result.innerHTML = "";

try{

const apiKey = "6e6f9659fef62e5c5d1103979100d281";

const response = await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
);

if(!response.ok){
throw new Error("City not found");
}

const data = await response.json();

loading.textContent = "";

result.innerHTML = `
<h3>${data.name}</h3>
<p>Temperature: ${data.main.temp} °C</p>
<p>Weather: ${data.weather[0].description}</p>
<p>Humidity: ${data.main.humidity}%</p>
`;

}

catch(err){

loading.textContent = "";
error.textContent = err.message;

}

}