const params = new URLSearchParams(window.location.search);



const products = [
    {
        id: "fc-1888",
        name: "flux capacitor"
    },
    {
        id: "fc-2050",
        name: "power laces"
    },
    {
        id: "fs-1987",
        name: "time circuits"
    },
    {
        id: "ac-2000",
        name: "low voltage reactor"
    },
    {
        id: "jj-1969",
        name: "warp equalizer"
    }
];


const productId = params.get("product");

const rating = params.get("rating");

const installationDate = params.get("installationDate");


const selectedProduct = products.find(
    (product) => product.id === productId
);

const validRating = ["1", "2", "3", "4", "5"].includes(rating);

const validDate = /^\d{4}-\d{2}-\d{2}$/.test(installationDate || "");

const validSubmission =
    selectedProduct && validRating && validDate;


if (validSubmission) {


    document.querySelector("#product").textContent =
        selectedProduct.name;


    document.querySelector("#rating").textContent =
        `${rating} out of 5 stars`;

    document.querySelector("#installationDate").textContent =
        installationDate;


    const features = params.getAll("features");

    document.querySelector("#features").textContent =
        features.length > 0
            ? features.join(", ")
            : "None selected";


    document.querySelector("#writtenReview").textContent =
        params.get("writtenReview") ||
        "No written review provided";

    document.querySelector("#userName").textContent =
        params.get("userName") ||
        "Anonymous";

    let reviewCount = Number(
        localStorage.getItem("reviewCount") || 0
    );

    reviewCount++;

    localStorage.setItem(
        "reviewCount",
        reviewCount
    );

    document.querySelector("#reviewCount").textContent =
        reviewCount;

} else {

    document.querySelector(".success-message").textContent =
        "No valid review submission was found. Please complete the form first.";

    document.querySelector(".review-details").hidden = true;

    document.querySelector(".counter").hidden = true;

}

document.querySelector("#currentYear").textContent =
    new Date().getFullYear();

document.querySelector("#lastModified").textContent =
    `Last Modification: ${document.lastModified}`;
