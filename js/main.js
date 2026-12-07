import { affichermodal, cancelModal,ajouter} from "./add.js";
import { afficherModify} from "./modify.js";
import { Supprimer } from "./supp.js";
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

const derniereVille = localStorage.getItem("derniereVille");
if(derniereVille){
    document.getElementById("searchVille").value = derniereVille;
   getMeteo(derniereVille);
}

