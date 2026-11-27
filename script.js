const boutonTheme = document.querySelector(".bouton-theme");

boutonTheme.addEventListener("click", function () {
    document.body.classList.toggle("mode-sombre");

    if (document.body.classList.contains("mode-sombre")) {
        boutonTheme.textContent = "☀️ Mode Clair";
    } else {
        boutonTheme.textContent = "🌙 Mode sombre";
    }
});