import { affichermodal, cancelModal } from "./add.js";
import {getData, dataMeteo} from "./api.js"
import { searchPlant, selectCategory } from "./search.js";
import { affichage } from "./ui.js";

affichermodal()
cancelModal()
 
const data= JSON.parse(localStorage.getItem("data"))  || await getData();
console.log(data)
async function na() {

    const plantes= await getData();

affichage(plantes);
}
na();




const meteo=await dataMeteo()
console.log(meteo);

let tabPlants=[];
async function init(){
    try {
        tabPlants=await getData();
        searchPlant(tabPlants);
        selectCategory(tabPlants);
        console.log("filtered done")
    }catch(error){
        console.error("Erreur de chargement",error);
    }
} init();