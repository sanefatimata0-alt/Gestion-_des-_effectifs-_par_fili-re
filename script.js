let tableauxFilieres = [];
let tableauEffectifs = [];

let filiere = document.getElementById("filiere");
let effectif = document.getElementById("effectif");

let erreurFiliere = document.getElementById("erreurFiliere");
let erreurEffectif = document.getElementById("erreurEffectif");

let liste = document.getElementById("liste");
let total = document.getElementById("total");

let bouton = document.getElementById("ajouter");

// 🔹 Charger les données déjà enregistrées
tableauxFilieres = JSON.parse(localStorage.getItem("filieres")) || [];
tableauEffectifs = JSON.parse(localStorage.getItem("effectifs")) || [];

afficher();

bouton.addEventListener("click", () => {
    erreurFiliere.textContent = "";
    erreurEffectif.textContent = "";

    let nom = filiere.value.trim();
    let nombre = Number(effectif.value);
    let valide = true;

    if (nom == "") {
        erreurFiliere.textContent = "Veuillez saisir une filière.";
        valide = false;
    }
    if (effectif.value == "") {
        erreurEffectif.textContent = "Veuillez saisir un effectif.";
        valide = false;
    }
    if (isNaN(nombre) && effectif.value != "") {
        erreurEffectif.textContent = "Veuillez saisir un nombre valide.";
        valide = false;
    }
    if (tableauxFilieres.includes(nom)) {
        erreurFiliere.textContent = "Cette filière existe déjà.";
        valide = false;
    }
    if (nombre < 10 && effectif.value != "") {
        erreurEffectif.textContent = "L'effectif doit être supérieur ou égal à 10.";
        valide = false;
    }

    if (valide) {
        tableauxFilieres.push(nom);
        tableauEffectifs.push(nombre);
        localStorage.setItem("filieres", JSON.stringify(tableauxFilieres));
        localStorage.setItem("effectifs", JSON.stringify(tableauEffectifs));

        afficher();
        filiere.value = "";
        effectif.value = "";
    }
});

function afficher() {
    liste.innerHTML = "";
    let somme = 0;
    for (let i = 0; i < tableauxFilieres.length; i++) {
        let li = document.createElement("li");
        li.textContent = tableauxFilieres[i] + " : " + tableauEffectifs[i] + " étudiants";
        liste.appendChild(li);
        somme += tableauEffectifs[i];
    }
    total.textContent = "Total : " + somme + " étudiants";
}
