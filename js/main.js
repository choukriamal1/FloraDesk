import {getData} from "./api.js"

const plants=await getData()
console.log("data fetched")
console.log(plants);