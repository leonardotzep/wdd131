const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getUTCFullYear();
document.getElementById("lastModified").textContent = `Last Modified: ${document.lastModified}`;

const products = [
    {
        id: "fc-1888",
        name: "flux capacitor",
        averagerating: 4.5
    },
    {
        id: "fc-2050",
        name: "power laces",
        averagerating: 4.7
    },
    {
        id: "fc-1987",
        name: "time circuits",
        averagerating: 3.5
    },
    {
        id: "ac-2000",
        name: "low voltage reactor",
        averagerating: 3.9
    },
    {
        id: "jj-1969",
        name: "wrap equalizer",
        averagerating: 5.0
    }
]
const productSelect = document.getElementById("productName");

if (productSelect) {

    products.forEach(product => {

        const option = document.createElement("option");

        option.textContent = product.name;

        option.value = product.id;

        productSelect.appendChild(option);

    });

}




let reviewCount = localStorage.getItem("reviewCount");

if (reviewCount == null) {
    reviewCount = 0;
}

reviewCount = Number(reviewCount) + 1;
localStorage.setItem("reviewCount", reviewCount);
document.getElementById("reviewCount").textContent = reviewCount;