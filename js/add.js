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

const name = document.getElementById("inputName");
const price = document.getElementById("inputPrix");
const quantity = document.getElementById("inputQt");
const error=document.getElementById("modalErreur");

let regexNom=/^[A-Za-z ]{3,30}$/;
let regexPrice=/^[^-]\d{0,3}$/;
let regexQuantity=/^[^-]\d{0,3}$/;
export function stopSubmit(){
    if(!regexNom.test(name.value.trim())){
        error.textContent = "Nom invalide entrez une chaine de caractère entre 3 a 30 lettres";
        error.classList.remove("hidden");
        ajoutModal.disabled=true;
    }
    if(!regexPrice.test(price.value.trim())) {
        error.textContent = "prix positif de 3 chiffre";
        error.classList.remove("hidden");
        ajoutModal.disabled=true;
    } 
    if(!regexQuantity.test(quantity.value.trim())){
        error.textContent = "quantité est un nbr entier";
        error.classList.remove("hidden");
        ajoutModal.disabled=true;
    }
    else{
        ajoutModal.disabled=false;
    }
}


const formModal =document.getElementById("formModal");
formModal.addEventListener(("submit"), (e)=>{
    e.preventDefault();
    stopSubmit();

    if(ajoutModal.disabled){return;}

    let plantes = JSON.parse(localStorage.getItem("data")) || [];
   
    let plante = {
        id: Date.now(),
        scientificName: "",
        name: name.value.trim(),
        exposition: document.getElementById("inputExpo").value.trim(),
        price: Number(price.value.trim()),
        category: document.getElementById("inputCategory").value,
        quantity: Number(quantity.value.trim()),
        image: document.getElementById("inputImg").value.trim() || "images/favicon.jpg"
    };
    plantes.push(plante);
    localStorage.setItem("data", JSON.stringify(plantes));
    affichage(plantes);
    formModal.reset();
});
name.addEventListener("input", stopSubmit);
price.addEventListener("input", stopSubmit);
quantity.addEventListener("input", stopSubmit);


// nom, prix positif, quantité entière, URL image optionnelle
// Soumission avec un nom vide, un prix négatif (-20) ou une quantité
// invalide (abc) → blocage de la soumission avec messages d'erreur clairs en temps réel.

