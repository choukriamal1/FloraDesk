import {getData, dataMeteo} from "./api.js"
import { affichage } from "./ui.js";


affichage(await getData())
const plants=await getData()
console.log("data fetched")
console.log(plants);

const meteo=await dataMeteo()
console.log(meteo);