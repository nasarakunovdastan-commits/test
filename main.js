// 1
const extractNumbers = (str) => {
  return (str.match(/\d/g) || []).map(Number);
};

console.log(extractNumbers("a1fg5hj6")); // [1, 5, 6]
console.log(extractNumbers("hello")); // []

// 2

function fibonacci(a = 0, b = 1) {
  console.log(a);

  if (a >= 144) {
    return;
  }

  setTimeout(() => {
    fibonacci(b, a + b);
  }, 1000);
}

fibonacci();

// 3

async function getProducts() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");

    const products = await response.json();

    products.forEach((product) => {
      console.log(product.title);
    });
  } catch (error) {
    console.log("Ошибка:", error);
  }
}

getProducts();

// 4

const buttons = document.getElementById("buttons");

buttons.addEventListener("click", (event) => {
  if (event.target.tagName === "BUTTON") {
    document.body.style.backgroundColor = event.target.textContent.trim();
  }
});

// 5

const menuButton = document.getElementById("menuButton");
const menu = document.getElementById("menu");

menuButton.addEventListener("click", () => {
  menu.classList.toggle("active");
});

menu.addEventListener("click", (event) => {
  if (event.target.tagName === "LI") {
    const items = menu.querySelectorAll("li");

    items.forEach((item) => {
      item.classList.remove("active");
    });

    event.target.classList.add("active");
  }
});

// 6

let number = 0;

const counter = document.getElementById("counter");

const interval = setInterval(() => {
  number++;

  counter.textContent = number;

  if (number === 100) {
    clearInterval(interval);
  }
}, 1);

// 7

const productsContainer = document.getElementById("products");

async function getProducts() {
  try {
    const response = await fetch("products.json");

    const products = await response.json();

    const availableProducts = products.filter((product) => {
      return product.inStock === true;
    });

    availableProducts.forEach((product) => {
      const card = document.createElement("div");

      card.className = "card";

      card.innerHTML = `
                <h2>${product.name}</h2>
                <p>Цена: ${product.price} сом</p>
            `;

      productsContainer.append(card);
    });
  } catch (error) {
    console.log("Ошибка загрузки товаров:", error);
  }
}

getProducts();

// 8

const loadBtn = document.getElementById("loadBtn");
const searchInput = document.getElementById("searchInput");
const productBlock = document.getElementById("productBlock");

let allProductsData = [];

async function getProducts() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");

    const productList = await response.json();

    allProductsData = productList;

    showProducts(allProductsData);
  } catch (error) {
    console.log("Ошибка загрузки товаров:", error);
    productBlock.textContent = "Ошибка загрузки товаров!";
  }
}

function showProducts(productArray) {
  productBlock.innerHTML = "";

  productArray.forEach((item) => {
    const card = document.createElement("div");

    card.className = "card";

    card.innerHTML = `
            <h3>${item.title}</h3>
            <p>Цена: ${(item.price * 87).toFixed(2)} сом</p>
            <p>Рейтинг: ${item.rating.rate}</p>
        `;

    productBlock.append(card);
  });
}

loadBtn.addEventListener("click", getProducts);

searchInput.addEventListener("input", () => {
  const searchText = searchInput.value.toLowerCase();

  const filteredList = allProductsData.filter((item) => {
    return item.title.toLowerCase().includes(searchText);
  });

  showProducts(filteredList);
});
