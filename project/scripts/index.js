function displayCurrentYear() {
    const currentYear = document.getElementById("currentYear");
    currentYear.textContent = new Date().getUTCFullYear();
}

function displayLastModified() {
    document.getElementById("lastModified").textContent =
        `Last Modified: ${document.lastModified}`;
}
displayCurrentYear();
displayLastModified();

/* FUNCTIONS FOR BUTTON OPTION */
const menuButton = document.getElementById("menuButton");
const closeButton = document.getElementById("closeButton");
const menu = document.getElementById("menu");


function openMenu() {
    menu.classList.add("open");
    menuButton.classList.add("hidden");
}
menuButton.addEventListener("click", openMenu);


function closeMenu() {
    menu.classList.remove("open");
    menuButton.classList.remove("hidden");
}
closeButton.addEventListener("click", closeMenu);


function handleResize() {
    if (window.innerWidth >= 750) {
        menu.classList.remove("open");
        menuButton.classList.remove("hidden");
    }
}
window.addEventListener("resize", handleResize);

/* LOCALSTORAGE FOR CONTACT FORM */
const contactForm = document.querySelector(".contact form");

if (contactForm) {
    const savedName = localStorage.getItem("visitorName");
    if (savedName) {
        const heading = contactForm.querySelector("h2");
        if (heading) {
            heading.textContent = `Welcome back, ${savedName}! Contact us for more info!`;
        }
    }

    contactForm.addEventListener("submit", () => {
        const nameInput = document.getElementById("name");
        if (nameInput && nameInput.value.trim() !== "") {
            localStorage.setItem("visitorName", nameInput.value.trim());
        }
    });
}

/* LIST OF REFERENCES */ 
const imageReferences = [
    { title: "Semuc Champey Image", source: "Pexels", url: "https://www.pexels.com/es-es/" },
    { title: "Antigua Guatemala Image", source: "Agexport Hoy", url: "https://agexporthoy.export.com.gt/" },
    { title: "Kite in Guatemala Image", source: "cymantravel", url: "https://cymantravel.com/" },
    { title: "Traditional Guatemalan attire Image", source: "Buenas Noticias", url: "https://buenasnoticiasgt.com/" },
    { title: "Lake Atitlan Image and Traditional dance Image", source: "shutterstock", url: "https://www.shutterstock.com/" },
    { title: "Antigua Guatemala Image", source: "pixabay", url: "https://pixabay.com/" },
    { title: "Playa Blanca image and Tikal Petén Image", source: "Guatemala.com", url: "https://www.guatemala.com/" },
    { title: "Ruinas mayas de Yaxhá Image and Mercado Chichicastenango Image", source: "Visit Guatemala", url: "https://visitguatemala.gt/" },
    { title: "Semuc Champey Image", source: "barcelo", url: "https://www.barcelo.com/" },
    { title: "Castillo de San Felipe Image", source: "Mis viajes", url: "https://viajesdeelias.blogspot.com" },
    { title: "Islas Flores Image", source: "ojoconmipisto.com", url: "https://www.ojoconmipisto.com/" },
    { title: "Volcán Pacaya Image", source: "Volcán de Pacaya", url: "https://www.volcandepacaya.com.gt/" },
    { title: "Rio Dulce Image", source: "Expedia", url: "https://www.expedia.com/" },
    { title: "Volcán Acatenango Image", source: "Trek Guate Mala", url: "https://trekguatemala.com/" },
    { title: "Traditional clothing Image, Holy Week Image and Giant kite Image", source: "iStock", url: "https://www.istockphoto.com/" },
    { title: "Marimba instrument Image", source: "AGN", url: "https://agn.gt/" },
    { title: "Guatemalan cuisine Image", source: "FOODSHOTS", url: "https://foodshotsgt.com/" },
    { title: "Woman weaver Image", source: "brújula", url: "https://brujula.com.gt/" },
    { title: "Mayan ceremony Image", source: "gub.gt", url: "https://guatemala.gob.gt/" }
];

const referencesList = document.getElementById("image-references");

if (referencesList) {
    referencesList.innerHTML = imageReferences
        .map(ref => `
            <li>${ref.title} -
                <a href="${ref.url}" target="_blank" rel="noopener noreferrer">${ref.source}</a>
            </li>
        `)
        .join("");
}