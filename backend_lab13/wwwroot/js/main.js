function createCard(product) {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
        <p class="card-id">#${product.id}</p>
        <p class="card-name">${product.name}</p>
        <p class="card-category">${product.category}</p>
        <p class="card-price">${product.price.toLocaleString("ru-RU")} ₽</p>
    `;

    return card;
}

function renderProducts(products) {
    const grid = document.getElementById("productList");
    grid.innerHTML = "";

    products.forEach(product => {
        grid.appendChild(createCard(product));
    });
}

function setStatus(text) {
    document.getElementById("statusMsg").textContent = text;
}


async function loadAllProducts() {
    setStatus("загрузка...");
    try {
        const response = await fetch("/api/products");
        if (!response.ok) throw new Error(`ошибка: ${response.status}`);

        const products = await response.json();
        renderProducts(products);
        setStatus("");
    } catch (error) {
        setStatus(error.message);
    }
}

async function findProductById() {
    const id = document.getElementById("inputId").value.trim();

    if (!id) {
        setStatus("Введите айди товара");
        return;
    }

    setStatus("поиск...");
    try {
        const response = await fetch(`/api/products/${id}`);

        if (response.status === 404) {
            setStatus(`товар с таким айди не найден.`);
            document.getElementById("productList").innerHTML = "";
            return;
        }

        if (!response.ok) throw new Error(`ошибка: ${response.status}`);

        const product = await response.json();
        renderProducts([product]);
        setStatus("");
    } catch (error) {
        setStatus(error.message);
    }
}

document.getElementById("btnLoad").addEventListener("click", loadAllProducts);

document.getElementById("btnClear").addEventListener("click", () => {
    document.getElementById("productList").innerHTML = "";
    document.getElementById("inputId").value = "";
    setStatus("");
});

document.getElementById("btnFind").addEventListener("click", findProductById);

document.getElementById("inputId").addEventListener("keydown", (event) => {
    if (event.key === "Enter") findProductById();
});