import { affichage } from "./ui.js";

const btn= document.getElementById("openModal");
const cancel = document.getElementById("cancelModal");
const modal=document.getElementById("modal");
const ajoutModal=document.getElementById("ajoutModal");

export function affichermodal(){
    btn.addEventListener("click",()=>{
        modal.classList.remove("hidden");
        modal.classList.add("flex");
    });
};
export function cancelModal(){
    cancel.addEventListener("click", ()=>{
        modal.classList.add("hidden");
        modal.classList.remove("flex");
        modal.querySelector("#formModal").reset();
    });
};


const formModal =document.getElementById("formModal");
formModal.addEventListener(("submit"), (e)=>{
    e.preventDefault();
    let plantes = JSON.parse(localStorage.getItem("data")) || [];
   
    let plante = {
        id: Date.now(),
        scientificName: "",
        name: document.getElementById("inputName").value.trim(),
        exposition: document.getElementById("inputExpo").value.trim(),
        price: Number(document.getElementById("inputPrix").value.trim()),
        category: document.getElementById("inputCategory").value,
        quantity: Number(document.getElementById("inputQt").value.trim()),
        image: document.getElementById("inputImg").value.trim() || "images/favicon.jpg"
    };
    plantes.push(plante);
    localStorage.setItem("data", JSON.stringify(plantes));
    affichage(plantes);
    formModal.reset();
});

// nom, prix positif, quantité entière, URL image optionnelle
// Soumission avec un nom vide, un prix négatif (-20) ou une quantité
// invalide (abc) → blocage de la soumission avec messages d'erreur clairs en temps réel.
let regexNom=/^[A-Za-z ]{3,30}$/;
let regexPrice=/^[^-]\d{0,3}$/;
let regexQuantity=/^[^-]\d{0,3}$/;
export function stopSubmit(){
    if(regexNom.test(name.value) && regexPrice.test(price.value) && regexQuantity.test(quantity.value)){
        return ajoutModal.disabled=false;
    }
    else{
        return ajoutModal.disabled=true;
    }
}
