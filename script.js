const boutonTheme = document.querySelector(".bouton-theme");
const boutonClic = document.querySelector(".bouton-compteur");
const texteCompteur = document.querySelector(".text-compteur");

boutonTheme.addEventListener("click", function () {
    document.body.classList.toggle("mode-sombre");

    if (document.body.classList.contains("mode-sombre")) {
        boutonTheme.textContent = "☀️ Mode Clair";
    } else {
        boutonTheme.textContent = "🌙 Mode sombre";
    }
});


let compteur = 0;

boutonClic.addEventListener("click", function () {
    compteur = compteur + 1;

    if (compteur === 10) {
        texteCompteur.textContent = "BRAVO !!! Tu as cliqué " + compteur + " fois déjà";
    } else {
        texteCompteur.textContent = "Tu as cliqué " + compteur + " fois.";
    }
});