let cards=document.getElementById("cards-plants");

let kpiStock=document.getElementById("kpiStock");
let kpiUnits=document.getElementById("kpiUnits");
let KpiDh=document.getElementById("KpiDh");

export function affichage(plants){

    kpiStock.textContent=plants.length;

    let totalQuantity=0;
    plants.forEach((plant)=>{
        totalQuantity += plant.quantity;
        return plant.quantity;
    })
    kpiUnits.textContent=totalQuantity;

    let prix=0;
    plants.forEach((plant)=>{
        prix +=plant.price;
    })
    KpiDh.textContent=`${prix} DH`;

    cards.innerHTML ="";
    plants.forEach( (plant)=>{
        let stockCritique ="";
        if(plant.quantity <=5 ){
            stockCritique =`<span class="rounded bg-red-100 px-2 text-xs text-red-700">Stock critique</span>`;
        }
        cards.innerHTML +=`
            <div data-id ="${plant.id}" class="flex flex-col rounded-2xl border border-slate-200 shadow-xl transition hover:shadow-md cursor-pointer">
                <img src="${plant.image}" alt="${plant.name}" class="h-48 w-full object-cover rounded-t-xl">
               
                <div class="p-4 flex flex-col gap-2">
                    <div class="flex justify-between items-start gap-2">
                        <div>
                            <p class="text-cyan-800 font-bold">${plant.name}</p>
                            <p class="text-cyan-800 text-ms italic">${plant.scientificName}</p>
                        </div>
                        ${stockCritique}
                    </div>

                    <p class="text-xs text-emerald-900 font-semibold">Categorie :${plant.category}</p>
                    <p class="text-sm text-emerald-900 font-semibold">Quantité : <strong>${plant.quantity}</strong></p>
                    <p class="text-sm text-emerald-900 font-semibold">Prix : <strong>${plant.price} DH</strong></p>

                    <div class="flex  gap-2">
                        <div class="flex px-6 py-1 gap-2 rounded-xl border border-red ">
                            <button class="px-2 rounded-full border border-red text-xs text-red-700">-</button>
                            <span>1</span>
                            <button class="px-2 rounded-full border border-red text-xs text-green-700">+</button>
                        </div>
                        <div class="flex gap-2">
                            <button data-id ="${plant.id}" class="btn-modifie flex-1  rounded-xl border border-emerald-900 py-2 px-1 text-xs cursor-pointer" >Modifier</button>
                            <button data-id ="${plant.id}" class="btn-supp flex-1 rounded-xl border border-red py-2 px-1 text-xs text-red-700">Supprimer</button>
                        </div>
                    </div>
                </div>
            </div>`;
    });
    
}

// const a = document.querySelectorAll("#plants-grid article");
// console.log(a);

// a.forEach(p=>{
//     if(p.querySelector(".name").textContent.toLowerCase().includes("menthe")){
//         console.log(p);
//     }else{
//         p.classList.add("hidden");
//     }
// })