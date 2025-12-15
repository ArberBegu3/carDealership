// === CAR DATA ===================================
const cars = [
  {
    name: "Tesla Model 3",
    type: "Cars",
    year: 2025,
    model: "LC76",
    fuel: "Electric",
    used: true,
    price: "$42,000",
    image: "img/Tesla.png"
  },
  {
    name: "Ford F150",
    type: "Trucks",
    year: 2025,
    model: "XL",
    fuel: "Diesel",
    used: false,
    price: "$55,000",
    image: "img/Ford.avif"
  },
  {
    name: "Ford F150 Electric",
    type: "Electric",
    year: 2025,
    model: "XL",
    fuel: "Electric",
    used: false,
    price: "$60,000",
    image: "img/FordElectric.png"
  },
  {
    name: "Audi",
    type: "Cars",
    year: 2025,
    model: "XL",
    fuel: "Diesel",
    used: false,
    price: "$50,000",
    image: "img/AudiA6.webp"
  }
];

// === FILTERING ===================================
function filterCarsByCategory(category) {
  if (category === "Cars") return cars;
  return cars.filter(car => car.type === category);
}

// === RENDER CAR CARDS =============================
function displayCars(list) {
  const container = document.querySelector(".cards-container");
  container.innerHTML = "";

  list.forEach(car => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <div class="card-header">
        <h3>${car.name}</h3>
        <p>${car.used ? "Used" : "New"}</p>
      </div>

      <div class="card-content">
        <div class="image">
          <img src="${car.image}" alt="${car.name}">
        </div>

        <ul>
          <li><span>model year</span> ${car.year}</li>
          <li><span>model</span> ${car.model}</li>
        </ul>

        <h3 class="price">${car.price}</h3>

        <button class="order-btn">
          Order now <i class="fa-solid fa-chevron-right"></i>
        </button>

        <button class="show-more-btn">Show More</button>
      </div>
    `;
    container.appendChild(card);
  });

  attachModalEvents();
}

// === INITIAL LOAD ================================
displayCars(cars);

// === CATEGORY BUTTONS ============================
document.querySelectorAll(".category").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".category.active")?.classList.remove("active");
    btn.classList.add("active");

    const category = btn.textContent;
    const list = filterCarsByCategory(category);
    displayCars(list);
  });
});

// === MODAL LOGIC =================================
const modal = document.getElementById("carModal");
const closeModal = document.getElementById("closeModal");

const modalImage = document.getElementById("modalImage");
const modalName = document.getElementById("modalName");
const modalStatus = document.getElementById("modalStatus");
const modalYear = document.getElementById("modalYear");
const modalModel = document.getElementById("modalModel");
const modalFuel = document.getElementById("modalFuel");
const modalType = document.getElementById("modalType");
const modalPrice = document.getElementById("modalPrice");

function attachModalEvents() {
  document.querySelectorAll(".show-more-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".card");

      modalImage.src = card.querySelector("img").src;
      modalName.textContent = card.querySelector("h3").textContent;
      modalStatus.textContent = card.querySelector("p").textContent;
      modalYear.textContent = card.querySelectorAll("li")[0].textContent.slice(10);
      modalModel.textContent = card.querySelectorAll("li")[1].textContent.slice(5);
      modalFuel.textContent = "Unknown"; // can add fuel info in car object
      modalType.textContent = "Car";
      modalPrice.textContent = card.querySelector(".price").textContent;

      modal.classList.add("show");
    });
  });
}

closeModal.addEventListener("click", () => modal.classList.remove("show"));
modal.addEventListener("click", e => {
  if (e.target === modal) modal.classList.remove("show");
});

// === HAMBURGER MENU =================================
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.navbar-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('show');
      hamburger.classList.toggle('active');
    });
  }
});
