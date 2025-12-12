const cars = [
  {
    name: "Audi",
    type: "Cars",
    year: 2025,
    model: "XL",
    fuel: "Diesel",
    used: false,
    price: "$50,000",
    image: "img/AudiA6.webp"
  },
  {
    name: "Tesla Model 3",
    type: "Electric",
    year: 2025,
    model: "LC76",
    fuel: "Electric",
    used: true,
    price: "$42,000",
    image: "img/Tesla.png",
    link: "cars.html"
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
  
];

function filterCarsByCategory(category) {
  if (category === "Cars") {
    return cars;
  }
  return cars.filter(car => car.type === category);
}

function displayCars(carList) {
  const container = document.querySelector(".cards-container");
  container.innerHTML = "";

  carList.forEach(car => {
    const carCard = document.createElement("div");
    carCard.classList.add("card");

    carCard.innerHTML = `
      <div class="card-header">
        <h3>${car.name}</h3>
        <p>${car.used ? "Used" : "New"}</p>
      </div>
      <div class="card-content">
        <div class="image">
        <a href="cars.html">
          <img src="${car.image}" alt="${car.name}">
        </a>
          </div>
        <ul>
          <li><span>Model year:</span> ${car.year}</li>
          <li><span>Model:</span> ${car.model}</li>
          <li><span>Fuel:</span> ${car.fuel}</li>
        </ul>
        <h3 class="price">${car.price}</h3>
       
      </div>
    `;

    container.appendChild(carCard);
  });
}

document.querySelectorAll(".category").forEach(button => {
  button.addEventListener("click", event => {
    document.querySelectorAll(".category").forEach(btn =>
      btn.classList.remove("active")
    );

    event.target.classList.add("active");

    const selectedCategory = event.target.textContent;
    const filteredCars = filterCarsByCategory(selectedCategory);
    displayCars(filteredCars);
  });
});

document.addEventListener("DOMContentLoaded", () => {
  displayCars(cars);
});
