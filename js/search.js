import { affichage } from "./ui.js";

export function searchPlant(plants){
    const searchplant= document.getElementById("searchplant");
    searchplant.addEventListener("input", (e)=>{
        const filtered=plants.filter(function(plant){
            return (plant.name).toUpperCase().includes(e.target.value.toUpperCase());
        });
        affichage(filtered)
    });
}; 

export function selectCategory(categories){
    const selectCat = document.getElementById("selectCat");
    selectCat.addEventListener("change", (e)=>{
        
        const selected=categories.filter(function(category){
            return e.target.value === "Toutes" || category.category === e.target.value;
        });
        affichage(selected);
    });
}

