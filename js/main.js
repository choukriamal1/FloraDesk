import { affichermodal, cancelModal,ajouter, afficherModify, Supprimer } from "./add.js";
import {getData} from "./api.js"
import { searchPlant, selectCategory, triSort } from "./search.js";
import { affichage } from "./ui.js";
import { getMeteo } from "./weather.js";

affichermodal()

afficherModify()

cancelModal()
Supprimer()

const plantes= await getData();
affichage(plantes);
searchPlant(plantes);
selectCategory(plantes);
triSort(plantes);
ajouter(plantes);


getMeteo();
const conseil = getConseil(weathercode);
// console.log(meteo);
// const data= JSON.parse(localStorage.getItem("data"))  || await getData();
// console.log(data)


// const meteo=await dataMeteo()
// console.log(meteo);

// let tabPlants=[];
// async function init(){
//     try {
//         tabPlants=await getData();
//         searchPlant(tabPlants);
//         selectCategory(tabPlants);
//         console.log("filtered done")
//     }catch(error){
//         console.error("Erreur de chargement",error);
//     }
// } init();

