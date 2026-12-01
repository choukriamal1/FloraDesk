import { affichermodal, cancelModal } from "./add.js";
import {getData, dataMeteo} from "./api.js"
import { affichage } from "./ui.js";

affichermodal()
cancelModal()


affichage(await getData())
const plants=await getData()

console.log("data fetched")
console.log(plants);

const meteo=await dataMeteo()
console.log(meteo);