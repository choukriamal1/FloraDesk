import { affichage } from "./ui.js";

export function searchPlant(plants){
    const searchplant= document.getElementById("searchplant");
    searchplant.addEventListener("input", (e)=>{
        const filtered=plants.filter(function(plant){
            return (plant.name).toUpperCase().includes(e.target.value.toUpperCase());
        });
        affichage(filtered)
    });
}