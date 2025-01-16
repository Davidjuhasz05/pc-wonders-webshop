async function getInventory() {
    const productsData = await fetch("/stock");
    const products = await productsData.json();
    return products;
}

function getProduct(products, name) {
    const product = products.find(product => product.name === name);
    return product;
}

function displayProducts(products, list) {
    products.forEach(product => {
        const listElement = document.createElement("li");
        listElement.innerText = product.name;
        list.appendChild(listElement);
    });
}

function clearPreviousButtons() {
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => { if(button.id !== "shopping-cart" && button.id !== "editor-page") button.remove() });
}

async function handleClickedProduct(event, products) {
    clearPreviousButtons();
    const clickedProduct = event.target;
    const productName = event.target.innerText;
    const product = getProduct(products, productName);

    const addButton = document.createElement("button");
    addButton.id = "add-to-shopping-cart";
    addButton.innerText = "Add to shopping cart";
    clickedProduct.appendChild(addButton);
    addButton.addEventListener("click", () => handleAddToCart(product));
}

async function handleAddToCart(product) {
    await fetch("/api/cart", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(product)
    });
}

function createFilter(products) {
    const categories = products.reduce((acc, current) => {
        current.categories.forEach(category => {
            if(!acc.includes(category)) {
                acc.push(category)
            }
        });

        return acc;
    }, []);

    const select = document.getElementById("category-filter");

    categories.forEach(category => {
        const option = document.createElement("option");
        option.innerText = category;
        select.appendChild(option);
    });
}

function handleFiltering(event, products) {
    const selectedCategory = event.target.value;
    const filteredProducts = products.filter(product => product.categories.includes(selectedCategory));
    const productList = document.getElementById("product-list");
    productList.innerHTML = "";
    displayProducts(filteredProducts, productList);
}

async function main() {
    const root = document.getElementById("root");
    const productList = document.createElement("ul");
    productList.id = "product-list";
    root.appendChild(productList);

    const products = await getInventory();
    displayProducts(products, productList);

    const shoppingCartButton = document.getElementById("shopping-cart");
    const editorPageButton = document.getElementById("editor-page");
    
    shoppingCartButton.addEventListener("click", () => {
        window.location.href = "/shopping-cart";
    });

    editorPageButton.addEventListener("click", () => {
        document.getElementById("passwordInput").value === "admin" ? 
            window.location.href = "/editor" : alert("Wrong password!");
    });

    createFilter(products);

    const select = document.getElementById("category-filter");
    select.addEventListener("change", event => handleFiltering(event, products));

    productList.addEventListener("click", event => handleClickedProduct(event, products));
}

main();