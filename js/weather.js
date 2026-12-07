const weatherCodeMap = {
    0: ["Clear Sky", "sun.png"],
    1: ["Mainly Clear", "sun.png"],
    2: ["Partly Cloudy", "cloudy.png"],
    3: ["Overcast", "overcast.png"],
    45: ["Fog", "fog.png"],
    48: ["Depositing Rime Fog", "fog.png"],
    ///////////////////////////////
    51: ["Light Drizzle", "rain.png"],
    53: ["Moderate Drizzle", "rain.png"],
    55: ["Dense Drizzle", "rain.png"],
    56: ["Light Freezing Drizzle", "rain.png"],
    57: ["Dense Freezing Drizzle", "rain.png"],
    61: ["Slight Rain", "rain.png"],
    63: ["Moderate Rain", "rain.png"],
    65: ["Heavy Rain", "rain.png"],
    66: ["Light Freezing Rain", "rain.png"],
    67: ["Dense Freezing Rain", "rain.png"],
    ////////////////////////////////////////
    71: ["Light Snow", "snow.png"],
    73: ["Moderate Snow", "snow.png"],
    75: ["Heavy Snow", "snow.png"],
    77: ["Snow Grains", "snow.png"],
    //////////////////////////////////////
    80: ["Slight Rain Showers", "rain.png"],
    81: ["Moderate Rain Showers", "rain.png"],
    82: ["Violent Rain Showers", "rain.png"],
    //////////////////////////////////////////
    85: ["Slight Snow Showers", "snow.png"],
    86: ["Heavy Snow Showers", "snow.png"],
    95: ["Thunderstorm", "thunderstorm.png"],
    96: ["Thunderstorm With Slight Hail", "thunderstorm.png"],
    99: ["Thunderstorm With Heavy Hail", "thunderstorm.png"]
};

const searchVille =document.getElementById("searchVille");
const btnsearch =document.getElementById("searchbtn");
const loadingEl = document.getElementById("loading");

btnsearch.addEventListener("click",  (e) =>{
    getMeteo(searchVille.value)
    });
    

function viderMeteo(){
    ["villeName", "temperature", "WeatherCondition", "wind-speed"].forEach((id)=>
        {
            document.getElementById(id).textContent="";
        });
    }

export async function getMeteo (ville){
    const conseilEl = document.getElementById("conseil");
    const nomVille = ville.trim();

    if (nomVille === "") {
        conseilEl.textContent = "Veuillez saisir une ville";
        conseilEl.classList.add("text-red-700", "bg-red-100");
        return;
    }

    viderMeteo();
    conseilEl.textContent = "";
    conseilEl.classList.remove("text-red-700", "bg-red-100");
    loadingEl.classList.remove("hidden");
    try{
        const geoUrl=`https://geocoding-api.open-meteo.com/v1/search?name=${nomVille}`;
        const response = await fetch(geoUrl);
        const dataLongitud = await response.json();
        // console.log(dataLongitud);

        if(!dataLongitud.results){
            throw new Error("ville introuvable");
        }

        const latitude = dataLongitud.results[0].latitude;
        const longitude = dataLongitud.results[0].longitude;
        const country = dataLongitud.results[0].country;
        const name = dataLongitud.results[0].name;



        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
        const responeMeteo = await fetch(weatherUrl);
        const dataMeteo = await responeMeteo.json();
        console.log(dataMeteo);

        const temperature = dataMeteo.current_weather.temperature;
        const windSpeed = dataMeteo.current_weather.windspeed;
        const weathercode= dataMeteo.current_weather.weathercode;

        const conseil = getConseil(weathercode);
        document.getElementById("conseil").textContent = conseil;


        const [weatherCondition, weatherImage] = weatherCodeMap[weathercode];

        document.getElementById("villeName").textContent   =` ${name}, ${country}`;
        document.getElementById("weather-image").src =`imgMeteo/${weatherImage}`;
        document.getElementById("temperature").textContent  =`${temperature} °C` ;
        document.getElementById("WeatherCondition").textContent  =weatherCondition;
        document.getElementById("wind-speed").textContent =` ${windSpeed} km/h`;
    
        localStorage.setItem("derniereVille", nomVille);
    }catch(error){
        if (error.message === "ville introuvable") {
            conseilEl.textContent = "ville introuvable";
            document.getElementById("weather-image").src =`images/Weather app icon.jpg`;
        } else {
            conseilEl.textContent = "Erreur réseau : vérifiez votre connexion";
        }
        conseilEl.classList.add("text-red-700", "bg-red-100");
    }finally{
        loadingEl.classList.add("hidden");
    }
    }


    export function getConseil(weathercode) {

        if (weathercode >= 0 && weathercode <= 3) {
            return "Vérifiez l'humidité du sol et arrosez les plantes si nécessaire";
        }

        else if (weathercode === 45 || weathercode === 48) {
            return "Surveillez l'humidité des feuilles";
        }

        else if (weathercode >= 51 && weathercode <= 67) {
            return "Pluie ou bruine : réduisez l'arrosage et vérifiez le drainage des pots";
        }

        else if (weathercode >= 71 && weathercode <= 77) {
            return "Neige : protégez les plantes sensibles au froid";
        }

        else if (weathercode >= 80 && weathercode <= 82) {
            return "Vérifiez que les pots ne retiennent pas trop d'eau";
        }
        else if (weathercode === 85 || weathercode === 86) {
            return "Protégez les plantes fragiles et surveillez le froid";
        }
        else if (weathercode >= 95 && weathercode <= 99) {
            return "Placez les plantes fragiles à l'abri";
        }
        else {
            return "Aucun conseil disponible";
        }
    }

    
//pull request 
// add vs commit 
//target vs current target
//findindex vs find
//spread vs rest
//prix card one clickéc sommer avec card suivant clickée
//filter
//http request / fetch 
//hosting let var *
//block scop global scoop
//http request plusieurs fois 
//promise all 
//eventloop
