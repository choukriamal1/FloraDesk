export async function getData() {
    const sauvegarder=JSON.parse(localStorage.getItem("data"));
    if(sauvegarder){
        return sauvegarder;
    }
    try {
        const res = await fetch("plants/plants.json");
        if (!res.ok) {
            throw new Error("Erreur de chargement : " + res.status);
        }
        const data = await res.json();

        localStorage.setItem("data", JSON.stringify(data.plants));
        return data.plants;
    } catch (error) {
        console.error(error);
       return [];
    }
}




 