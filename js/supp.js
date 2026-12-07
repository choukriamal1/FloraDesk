import { getData } from "./api.js";
import { affichage } from "./ui.js";

const cartes = document.getElementById("cards-plants");
export function Supprimer(){
    cartes.addEventListener("click", async (e)=>{
        const btnSupp=e.target.closest(".btn-supp");
        if(!btnSupp){
            return;
        }

        let plantes = await getData ();
        let msg = confirm(`Voulez vous bien supprimer cette carte ??`);
        if(!msg){
            return;
        }
        let restePlantes = plantes.filter(plant => {
            if(plant.id != btnSupp.dataset.id){
                return plant;
            }
        });
        localStorage.setItem("data",JSON.stringify(restePlantes));
        affichage(restePlantes);
    })
}