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
};

export function triSort(plantes){
    const tricroi =document.getElementById("selecttri");
   
    tricroi.addEventListener("change", (e)=>{
        let tablePlantes=[...plantes];
        if(e.target.value==="az"){
            tablePlantes.sort((a,b)=>a.name.localeCompare(b.name));
        }
        else if(e.target.value==="za"){
            tablePlantes.sort((a,b)=>b.name.localeCompare(a.name));
        }
        else if(e.target.value==="croissant"){
            tablePlantes.sort((a,b)=>a.price - b.price);
            console.log("croissant")
        }
        else if(e.target.value==="decroissant"){
            tablePlantes.sort((a,b)=>b.price - a.price);
        }
        else if(e.target.value==="stock"){
            tablePlantes.sort((a,b)=>a.quantity - b.quantity);
        }
        affichage(tablePlantes);
    });
    
}

