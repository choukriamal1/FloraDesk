import { affichage } from "./ui.js";

let results = []

export function selectCategory(categories){
    const selectCat = document.getElementById("selectCat");
    selectCat.addEventListener("change", (e)=>{
        const selected=categories.filter(function(category){
            return e.target.value === "Toutes" || category.category === e.target.value;
        });
        results = selected
        affichage(selected);
    });
};


export function searchPlant(plants){
    const searchplant= document.getElementById("searchplant");
    searchplant.addEventListener("input", (e)=>{
        if(results.length ==0){
            const filtered= plants.filter(function(plant){
            return (plant.name).toUpperCase().includes(e.target.value.toUpperCase());
        });
        affichage(filtered)
        }else{
             const filtered= results.filter(function(plant){
            return (plant.name).toUpperCase().includes(e.target.value.toUpperCase());
        });
        affichage(filtered)
        }
        
    });
}; 



export function triSort(plantes){
    const tricroi =document.getElementById("selecttri");
   
    tricroi.addEventListener("change", (e)=>{
        let tablePlantes =[...plantes];
        if(e.target.value==="az"){
            tablePlantes.sort((a,b)=>a.name > b.name ? 1 : -1);
        }
        else if(e.target.value==="za"){
            tablePlantes.sort((a,b)=>a.name < b.name ? 1 : -1);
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
        else if(e.target.value === "stock-plus"){
            tablePlantes.sort((a,b)=> b.quantity -a.quantity);
        }
        affichage(tablePlantes);
    });
    
}

