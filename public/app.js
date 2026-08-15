const productsContainer = document.getElementById("products");
const productCount = document.getElementById("productCount");
const loadProductsButton = document.getElementById("loadProducts");

async function loadProducts() {
    const response = await fetch("/api/products");
    const products = await response.json();

    productCount.textContent = `${products.length} products`;

    productsContainer.innerHTML = "";

    products.forEach(product => {
        const card = document.createElement("div");

        card.className = "product";

        card.innerHTML = `
            <h3>${product.name}</h3>
            <p>Product #${product.id}</p>
            <div class="price">$${product.price}</div>
        `;

        productsContainer.appendChild(card);
    });
}

loadProductsButton.addEventListener("click", loadProducts);