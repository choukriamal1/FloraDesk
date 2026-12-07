import { getData } from "./api.js";
import { affichage } from "./ui.js";
const btn = document.getElementById("openModal");

const cancel = document.getElementById("cancelModal");
const modal = document.getElementById("modal");
const ajoutModal = document.getElementById("ajoutModal");

export function affichermodal() {
    btn.addEventListener("click", () => {
        idModif=null;
        modal.classList.remove("hidden");
        // btn.classList.add("bg-red");
        modal.classList.add("flex");
    });
};
const name = document.getElementById("inputName");
const price = document.getElementById("inputPrix");
const quantity = document.getElementById("inputQt");
const exposition = document.getElementById("inputExpo");
const category = document.getElementById("inputCategory");
const image = document.getElementById("inputImg");
const error = document.getElementById("modalErreur");
let idModif=null;

export function cancelModal() {
    cancel.addEventListener("click", () => {
        idModif=null;
        modal.classList.add("hidden");
        modal.classList.remove("flex");
        error.classList.add("hidden");
        modal.querySelector("#formModal").reset();
    });
};


let regexNom = /^[A-Za-z ]{3,30}$/;
let regexPrice = /^[^-]\d{0,3}$/;
let regexQuantity = /^[^-]\d{0,3}$/;
export function stopSubmit() {


    if (name.value.trim() === "" || exposition.value.trim() === "" || price.value.trim() === "" || category.value === "" || quantity.value.trim() === "") {
        error.textContent = "Il faut remplir les cases en premier";
        error.classList.remove("hidden");
        ajoutModal.disabled = true;
    }
    else if (!regexNom.test(name.value.trim())) {
        error.textContent = "Nom invalide: caractère entre 3 a 30 lettres";
        error.classList.remove("hidden");
        ajoutModal.disabled = true;
    }
    else if (!regexPrice.test(price.value.trim())) {
        error.textContent = "prix positif de 3 chiffre";
        error.classList.remove("hidden");
        ajoutModal.disabled = true;

    }
    else if (!regexQuantity.test(quantity.value.trim())) {
        error.textContent = "quantité est un nbr entier";
        error.classList.remove("hidden");
        ajoutModal.disabled = true;
    }
    else {
        error.classList.add("hidden");
        ajoutModal.disabled = false;
    }
}
const cartes = document.getElementById("cards-plants");

export function ajouter(plantes) {
    const formModal = document.getElementById("formModal");

    cartes.addEventListener("click", async (e)=>{
        const btnModify=e.target.closest(".btn-modifie");
        if(!btnModify){
            return;
        }
        document.getElementById("p-modal").textContent = "Modifier une plante par ses propriété";
        document.getElementById("renamebtn").textContent="Modifier";
        const id = btnModify.dataset.id;

        let modifiedPlant = plantes.find((plant)=> String(plant.id) === id);
        if(!modifiedPlant){return ;}

        idModif=modifiedPlant.id;

        name.value = modifiedPlant.name;
        price.value = modifiedPlant.price;
        quantity.value = modifiedPlant.quantity;
        exposition.value= modifiedPlant.exposition;
        category.value= modifiedPlant.category;
        image.value= modifiedPlant.image;

        stopSubmit();
        modal.classList.remove("hidden");
        modal.classList.add("flex");
    });  




    formModal.addEventListener(("submit"), async (e) => {
        e.preventDefault();
        stopSubmit();

        if (ajoutModal.disabled) { return; }

        if(idModif !== null){
            const plant = plantes.find((p)=>p.id === idModif);
            plant.name = name.value.trim();
            plant.price =Number( price.value.trim());
            plant.quantity = Number(quantity.value.trim());
            plant.exposition = exposition.value.trim();
            plant.category = category.value;
            plant.image = image.value.trim() || "images/favicon.jpg";
        }else{

        let plante = {
            id: Date.now(),
            scientificName: "",
            name: name.value.trim(),
            exposition: exposition.value.trim(),
            price: Number(price.value.trim()),
            category: category.value,
            quantity: Number(quantity.value.trim()),
            image: image.value.trim() || "images/favicon.jpg"
        };
        // console.log(plante)
        plantes.unshift(plante);
        }
        localStorage.setItem("data", JSON.stringify(plantes));
        
        affichage(plantes);
        idModif= null;
        formModal.reset();
        modal.classList.add("hidden");
        modal.classList.remove("flex");
    });
    name.addEventListener("input", stopSubmit);
    price.addEventListener("input", stopSubmit);
    quantity.addEventListener("input", stopSubmit);
    exposition.addEventListener("input", stopSubmit);
    category.addEventListener("change", stopSubmit);


    // nom, prix positif, quantité entière, URL image optionnelle
    // Soumission avec un nom vide, un prix négatif (-20) ou une quantité
    // invalide (abc) → blocage de la soumission avec messages d'erreur clairs en temps réel.

}



//cloner ??