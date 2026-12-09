const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getUTCFullYear();
document.getElementById("lastModified").textContent = `Last Modified: ${document.lastModified}`;

const menuButton = document.getElementById("menuButton");
const closeButton = document.getElementById("closeButton");
const menu = document.getElementById("menu");

menuButton.addEventListener("click", () => {
    menu.classList.add("open");
    menuButton.classList.add("hidden");
});

closeButton.addEventListener("click", () => {
    menu.classList.remove("open");
    menuButton.classList.remove("hidden");
});

window.addEventListener("resize", () => {
    if (window.innerWidth >= 750) {
        menu.classList.remove("open");
        menuButton.classList.remove("hidden");
    }
});