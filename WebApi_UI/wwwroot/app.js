const productsEl = document.getElementById("productList");
const template = document.getElementById("productTemplate");
const searchInput = document.getElementById("searchInput");
const chips = [...document.querySelectorAll(".chip")];

let allProducts = [];
let activeCategory = "all";

const fallbackProducts = [
  { productName: "Bluetooth Kulaklık", unitPrice: 899, categoryId: 1 },
  { productName: "Spor Tişört", unitPrice: 349, categoryId: 2 },
  { productName: "Akıllı Lamba", unitPrice: 499, categoryId: 3 }
];

function render(products) {
  productsEl.innerHTML = "";

  if (!products.length) {
    productsEl.innerHTML = "<p>Filtreye uygun ürün bulunamadı.</p>";
    return;
  }

  for (const product of products) {
    const node = template.content.cloneNode(true);
    node.querySelector(".name").textContent = product.productName;
    node.querySelector(".meta").textContent = `Kategori #${product.categoryId ?? "?"}`;
    node.querySelector(".price").textContent = `${Number(product.unitPrice).toFixed(2)} ₺`;
    productsEl.appendChild(node);
  }
}

function applyFilters() {
  const q = searchInput.value.trim().toLowerCase();

  const filtered = allProducts.filter((p) => {
    const byCategory = activeCategory === "all" || String(p.categoryId) === activeCategory;
    const bySearch = !q || p.productName.toLowerCase().includes(q);
    return byCategory && bySearch;
  });

  render(filtered);
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    activeCategory = chip.dataset.category;
    applyFilters();
  });
});

searchInput.addEventListener("input", applyFilters);

async function loadProducts() {
  try {
    const response = await fetch("/api/products/getall");
    if (!response.ok) throw new Error("Api error");

    allProducts = await response.json();
    if (!Array.isArray(allProducts) || allProducts.length === 0) {
      allProducts = fallbackProducts;
    }
  } catch {
    allProducts = fallbackProducts;
  }

  applyFilters();
}

loadProducts();
