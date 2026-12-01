export async function getData(){
    try{
        let plants=JSON.parse(localStorage.getItem("data"))
        if(plants && plants.length>0)
        {
            return plants
        }
        else //if  tableau est vide.
        {
            const res =await fetch("plants.json/plants.json");
            if(!res.ok){
                throw new Error("Erreur de chargement : " + res.status);
            }
            const data=await res.json();
            localStorage.setItem("data" ,JSON.stringify(data.plants) )
            return data.plants;
        }
        
    }
    catch(error){
        console.error(error);
        throw error;
    }
}
// 404 signifie que la ressource demandée n'a pas été trouvée
////getItem() signifie récupérer une donnée
//localStorage stocke les données sous forme de texte (string)
//parse, récupérer les données enregistrées dans localStorage et les transformer en tableau ou objet JavaScript.
//Enregistrer les données dans localStorage puis les retourner
//if  tableau est vide.
//plants.json: si aucune donnée n'est disponible dans localStorage, essaie de charger le fichier JSON
// data=await res.json(); transformes le contenu de la réponse en données JavaScript.
     
        
