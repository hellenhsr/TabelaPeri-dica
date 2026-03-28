
const btnDarkMode = document.getElementById("toggle-dark-mode");

btnDarkMode.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");
    
    if (document.body.classList.contains("dark-mode")) {
        btnDarkMode.textContent = "Modo Claro";
    } else {
        btnDarkMode.textContent = "Modo Escuro";
    }
});