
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

  // Three additional temples

  {
    templeName: "Salt Lake Utah",
    location: "Salt Lake City, Utah, United States",
    dedicated: "1893, April, 6",
    area: 382207,
    imageUrl: "https://churchofjesuschristtemples.org/assets/img/temples/salt-lake-temple/salt-lake-temple-4037.jpg"
  },
  {
    templeName: "Rome Italy",
    location: "Rome, Italy",
    dedicated: "2019, March, 10",
    area: 41010,
    imageUrl: "https://churchofjesuschristtemples.org/assets/img/temples/rome-italy-temple/rome-italy-temple-3977.jpg"
  },
  {
    templeName: "Durban South Africa",
    location: "Umhlanga, KwaZulu-Natal, South Africa",
    dedicated: "2020, February, 16",
    area: 19860,
    imageUrl: "https://churchofjesuschristtemples.org/assets/img/temples/durban-south-africa-temple/durban-south-africa-temple-3654.jpg"
  }
];

const gallery = document.querySelector("#temple-gallery");
const resultCount = document.querySelector("#result-count");
const filterButtons = document.querySelectorAll(".filter-button");

// Get the dedication year
function getDedicationYear(temple) {
  return Number(temple.dedicated.split(",")[0]);
}

// Create an individual temple card
function createTempleCard(temple) {
  const card = document.createElement("article");
  card.className = "temple-card";

  const content = document.createElement("div");
  content.className = "card-content";

  const heading = document.createElement("h3");
  heading.textContent = temple.templeName;

  const details = document.createElement("dl");
  details.className = "temple-details";

  const detailItems = [
    ["Location", temple.location],
    ["Dedicated", temple.dedicated],
    ["Size", `${temple.area.toLocaleString()} sq ft`]
  ];

  detailItems.forEach(([label, value]) => {
    const wrapper = document.createElement("div");

    const term = document.createElement("dt");
    const description = document.createElement("dd");

    term.textContent = label;
    description.textContent = value;

    wrapper.append(term, description);
    details.append(wrapper);
  });

  const image = document.createElement("img");

  image.src = temple.imageUrl;
  image.alt = `${temple.templeName} temple exterior`;
  image.loading = "lazy";
  image.width = 400;
  image.height = 250;

  content.append(heading, details);
  card.append(content, image);

  return card;
}

// Display temples on the page
function displayTemples(templeList) {
  gallery.replaceChildren();

  if (templeList.length === 0) {
    const message = document.createElement("p");
    message.className = "empty-message";
    message.textContent = "No temples match this filter.";
    gallery.append(message);
  } else {
    templeList.forEach((temple) => {
      gallery.append(createTempleCard(temple));
    });
  }

  resultCount.textContent =
    `Showing ${templeList.length} of ${temples.length} temples`;
}

// Filter temples
function filterTemples(filterName) {
  switch (filterName) {

    case "old":
      return temples.filter(
        temple => getDedicationYear(temple) < 1900
      );

    case "new":
      return temples.filter(
        temple => getDedicationYear(temple) > 2000
      );

    case "large":
      return temples.filter(
        temple => temple.area > 90000
      );

    case "small":
      return temples.filter(
        temple => temple.area < 10000
      );

    case "home":
    default:
      return temples;
  }
}

// Add click events to navigation buttons
filterButtons.forEach((button) => {

  button.addEventListener("click", () => {

    const selectedFilter = button.dataset.filter;

    displayTemples(filterTemples(selectedFilter));

    filterButtons.forEach((item) => {
      const isActive = item === button;

      item.classList.toggle("active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    document.querySelector(".main-nav").classList.remove("open");

    document.querySelector(".menu-toggle")
      .setAttribute("aria-expanded", "false");
  });

});

// Mobile navigation menu
const menuToggle = document.querySelector(".menu-toggle");

menuToggle.addEventListener("click", () => {

  const nav = document.querySelector(".main-nav");

  const isOpen = nav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );

});

// Footer year and last modified date
document.querySelector("#current-year").textContent =
  new Date().getFullYear();

document.querySelector("#last-modified").textContent =
  document.lastModified;

// Display all temples when the page loads
displayTemples(temples);
