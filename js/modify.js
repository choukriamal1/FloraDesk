import { getData } from "./api.js";
import { affichage } from "./ui.js";

const cartes = document.getElementById("cards-plants");

const name = document.getElementById("inputName");
const price = document.getElementById("inputPrix");
const quantity = document.getElementById("inputQt");
const exposition=document.getElementById("inputExpo");
const category= document.getElementById("inputCategory");
const image= document.getElementById("inputImg");
const modal=document.getElementById("modal");

export  function afficherModify(){
    cartes.addEventListener("click", async (e)=>{
        const btnModify=e.target.closest(".btn-modifie");
        if(!btnModify){
            return;
        }
        let id= btnModify.dataset.id;
        modal.classList.remove("hidden");
        modal.classList.add("flex");
        let plantes = await getData ();
        let modifiedPlant = plantes.find((plant)=> plant.id === id)
        if(!modifiedPlant){return ;}

        name.value = modifiedPlant.name;
        price.value = modifiedPlant.price;
        quantity.value = modifiedPlant.quantity;
        exposition.value= modifiedPlant.exposition;
        category.value= modifiedPlant.category;
        image.value= modifiedPlant.image;
    });   
}
