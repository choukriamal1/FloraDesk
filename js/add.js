const btn= document.getElementById("openModal");
const cancel = document.getElementById("cancelModal");
const modal=document.getElementById("modal");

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
    });
}