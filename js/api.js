export async function getData() {
    const sauvegarder=JSON.parse(localStorage.getItem("data"));
    //gett itemp returm string ou null parse transforme string en tableau
    if(sauvegarder){
        return sauvegarder;
    }
    try {
        const res = await fetch("plants.json/plants.json");
        if (!res.ok) {
            throw new Error("Erreur de chargement : " + res.status);
        }
        const data = await res.json();

        localStorage.setItem("data", JSON.stringify(data.plants));
        console.log(data.plants)
        return data.plants;
    } catch (error) {
        console.error(error);
       return [];
    }
}
// const meteoAPI = ("https://api.open-meteo.com/v1/forecast?latitude=33.5731&longitude=-7.5898&current=temperature_2m,relative_humidity_2m,wind_speed_10m&hourly=temperature_2m,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Africa/Casablanca&forecast_days=7")
// export async function dataMeteo() {
//     try {
//         const response = await fetch(meteoAPI);
//         const datameteo = await response.json();
//         console.log(datameteo)
//         return datameteo;
//     }
//     catch (error) {
//         console.error(error);
//         throw error;
//     }
// }

// 404 signifie que la ressource demandée n'a pas été trouvée
//getItem() signifie récupérer une donnée
//localStorage stocke les données sous forme de texte (string)
//parse, récupérer les données enregistrées dans localStorage et les transformer en tableau ou objet JavaScript.
//Enregistrer les données dans localStorage puis les retourner
//if  tableau est vide.
//plants.json: si aucune donnée n'est disponible dans localStorage, essaie de charger le fichier JSON
// data=await res.json(); transformes le contenu de la réponse en données JavaScript.


