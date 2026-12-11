import { affichermodal, cancelModal,ajouter} from "./add.js";
import { Supprimer } from "./supp.js";
import {getData} from "./api.js"
import { searchPlant, selectCategory, triSort } from "./search.js";
import { affichage, color } from "./ui.js";
import { getMeteo } from "./weather.js";

affichermodal()
cancelModal()
Supprimer()

const plantes= await getData();
affichage(plantes);

searchPlant(plantes);
selectCategory(plantes);
triSort(plantes);
ajouter(plantes);
color(plantes)

const derniereVille = localStorage.getItem("derniereVille");
if(derniereVille){
    document.getElementById("searchVille").value = derniereVille;
   getMeteo(derniereVille);
}

