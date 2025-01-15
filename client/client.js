async function getInventory() {
    const productsData = await fetch("/stock");
    const products = await productsData.json();
    return products;
}

function displayProducts(products, list) {
    products.forEach(product => {
        const listElement = document.createElement("li");
        listElement.innerText = product.name;
        list.appendChild(listElement);
    });
}

function handleClickedProduct(event) {
    const productName = event.target.innerText;

    //add button next to clicked element to add it to shopping cart
}

async function main() {
    const root = document.getElementById("root");
    const productList = document.createElement("ul");
    productList.id = "product-list";
    root.appendChild(productList);

    const products = await getInventory();
    displayProducts(products, productList);

    const shoppingCartButton = document.getElementById("shopping-cart");
    
    shoppingCartButton.addEventListener("click", () => {
        window.location.href = "/shopping-cart";
    });

    productList.addEventListener("click", handleClickedProduct);
}

main();