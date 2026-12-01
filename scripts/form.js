const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getUTCFullYear();
document.getElementById("lastModified").textContent = `Last Modified: ${document.lastModified}`;