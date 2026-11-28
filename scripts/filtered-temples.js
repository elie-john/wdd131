
"use strict";

const temples = [
  {
    templeName: "Aba Nigeria",
    location: "Aba, Nigeria",
    dedicated: "2005, August, 7",
    area: 11500,
    imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg"
  },
  {
    templeName: "Manti Utah",
    location: "Manti, Utah, United States",
    dedicated: "1888, May, 21",
    area: 74792,
    imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg"
  },
  {
    templeName: "Payson Utah",
    location: "Payson, Utah, United States",
    dedicated: "2015, June, 7",
    area: 96630,
    imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg"
  },
  {
    templeName: "Yigo Guam",
    location: "Yigo, Guam",
    dedicated: "2020, May, 2",
    area: 6861,
    imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg"
  },
  {
    templeName: "Washington D.C.",
    location: "Kensington, Maryland, United States",
    dedicated: "1974, November, 19",
    area: 156558,
    imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg"
  },
  {
    templeName: "Lima Perú",
    location: "Lima, Perú",
    dedicated: "1986, January, 10",
    area: 9600,
    imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg"
  },
  {
    templeName: "Mexico City Mexico",
    location: "Mexico City, Mexico",
    dedicated: "1983, December, 2",
    area: 116642,
    imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg"
  },
  {
    templeName: "Salt Lake Utah",
    location: "Salt Lake City, Utah, United States",
    dedicated: "1893, April, 6",
    area: 382207,
    imageUrl: "https://www.churchofjesuschrist.org/imgs/c8f9e392284fb5ab45815e69507af83d668097bd/full/,500/0/default"
  },
  {
    templeName: "Rome Italy",
    location: "Rome, Italy",
    dedicated: "2019, March, 10",
    area: 41010,
    imageUrl: "https://www.churchofjesuschrist.org/imgs/60ecad34b8ccba920297633d3f3b4763a7785667/full/800,/0/default"
  },
  {
    templeName: "Durban South Africa",
    location: "Umhlanga, KwaZulu-Natal, South Africa",
    dedicated: "2020, February, 16",
    area: 19860,
    imageUrl: "https://www.churchofjesuschrist.org/imgs/61869e7ef5c903d7986efaf673c7e07cd0333b33/full/800,/0/default"
  }
];

const gallery = document.querySelector("#temple-gallery");
const resultCount = document.querySelector("#result-count");
const filterLinks = document.querySelectorAll(".filter-button");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

function getDedicationYear(temple) {
  return Number(temple.dedicated.split(",")[0]);
}

function createTempleCard(temple) {
  const card = document.createElement("article");
  card.classList.add("temple-card");

  const content = document.createElement("div");
  content.classList.add("card-content");

  const heading = document.createElement("h3");
  heading.textContent = temple.templeName;

  const details = document.createElement("dl");
  details.classList.add("temple-details");

  const detailItems = [
    ["Location", temple.location],
    ["Dedicated", temple.dedicated],
    ["Size", `${temple.area.toLocaleString()} sq ft`]
  ];

  detailItems.forEach(([label, value]) => {
    const wrapper = document.createElement("div");

    const term = document.createElement("dt");
    term.textContent = label;

    const description = document.createElement("dd");
    description.textContent = value;

    wrapper.appendChild(term);
    wrapper.appendChild(description);
    details.appendChild(wrapper);
  });

  const image = document.createElement("img");
  image.src = temple.imageUrl;
  image.alt = `${temple.templeName} temple exterior`;
  image.loading = "lazy";
  image.width = 400;
  image.height = 250;

  image.addEventListener("error", () => {
    image.alt = `Image unavailable for ${temple.templeName}`;
    image.classList.add("image-unavailable");
    image.removeAttribute("src");
    console.error(
      `Unable to load temple image: ${temple.templeName}`,
      temple.imageUrl
    );
  });

  content.appendChild(heading);
  content.appendChild(details);
  card.appendChild(content);
  card.appendChild(image);

  return card;
}

function displayTemples(templeList) {
  gallery.replaceChildren();

  if (templeList.length === 0) {
    const message = document.createElement("p");
    message.classList.add("empty-message");
    message.textContent = "No temples match this filter.";
    gallery.appendChild(message);
  } else {
    templeList.forEach((temple) => {
      gallery.appendChild(createTempleCard(temple));
    });
  }

  resultCount.textContent =
    `Showing ${templeList.length} of ${temples.length} temples`;
}

function filterTemples(filterName) {
  switch (filterName) {
    case "home":
      return temples;

    case "old":
      return temples.filter(
        (temple) => getDedicationYear(temple) < 1900
      );

    case "new":
      return temples.filter(
        (temple) => getDedicationYear(temple) > 2000
      );

    case "large":
      return temples.filter(
        (temple) => temple.area > 90000
      );

    case "small":
      return temples.filter(
        (temple) => temple.area < 10000
      );

    default:
      return temples;
  }
}

filterLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    const selectedFilter = link.dataset.filter;
    const filteredTemples = filterTemples(selectedFilter);

    displayTemples(filteredTemples);

    filterLinks.forEach((item) => {
      const isActive = item === link;

      item.classList.toggle("active", isActive);

      if (isActive) {
        item.setAttribute("aria-current", "page");
      } else {
        item.removeAttribute("aria-current");
      }
    });

    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );
});

document.querySelector("#current-year").textContent =
  new Date().getFullYear();

document.querySelector("#last-modified").textContent =
  document.lastModified;

displayTemples(temples);
