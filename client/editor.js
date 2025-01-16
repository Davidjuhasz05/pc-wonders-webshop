
async function getInventory() {
  const productsData = await fetch("/all");
  const products = await productsData.json();
  return products;
}

const createNewProductForm = () => `
  <div id="newProductFormDiv">
    <h2>Add new product:</h2>
    <form id="newProductForm">
      <label for="name">Name:</label>
      <input type="text" id="name" name="name"><br><br>
      <label for="price">Price:</label>
      <input type="number" id="price" name="price"><br><br>
      <label for="stock">Stock:</label>
      <input type="text" id="stock" name="stock">
      <p>("In Stock"/"Out of Stock")</p>
      <label for="category">Categories:</label>
      <input type="text" id="category" name="category">
      <p>separate categories with commas (AMD,CPU,...)</p>
      <input type="submit" value="Add">
    </form>
  </div>
`

function createButton(text, parent) {
  const but = document.createElement("button");
  parent.appendChild(but);
  but.innerText = text;
  return but;
}

function createItemDiv(parent, id) {
  const itemDiv = document.createElement("div");
  itemDiv.id = id;
  parent.appendChild(itemDiv);
  return itemDiv;
}

function fillItemInfoList(item, parent) {
  for (const key in item) {
    const data = document.createElement("li");
    parent.appendChild(data);
    data.innerText = `${key} : ${item[key]}`;
  }
}

function reloadInventory(products) {
  document.getElementById("inventory").remove();
  showInventory(products);
}

function createEditField(key, value, div) {
  if (key === "id") {
    const title = document.createElement("p");
    div.appendChild(title);
    title.innerText = `${key.toUpperCase()}: ${value}`;

    const valueTextField = document.createElement("textarea");
    valueTextField.innerText = value;
    return valueTextField;
  }
  const title = document.createElement("p");
  div.appendChild(title);
  title.innerText = `${key.toUpperCase()}:`;

  const valueTextField = document.createElement("textarea");
  div.appendChild(valueTextField);
  valueTextField.innerText = `${value}`;
  return valueTextField;
}

async function updateChangeToItem(item) {
const id=item.id;
const reqBody=JSON.stringify(item);
  
  await fetch(`/api/inventory/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: reqBody,
  });
}

async function postNewProduct(newProduct) {
  await fetch("/api/inventory", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newProduct)
  });
}

async function submitItemChanges(keys, textFields) {
  let itemData = {};
  for (let i = 0; i < keys.length; i++) {
    let data = textFields[i].value;
    if(keys[i] === "id" || keys[i] === "price") data = parseInt(data);
    if(keys[i] === "categories") data = data.split(",");
    itemData[keys[i]] = data;
  }
  await updateChangeToItem(itemData);
}

async function editItem(item, div) {
  div.innerText = "";
  const submitButton = createButton("Submit!", div);
  const keys = [];
  const textFields = [];
  for (const key in item) {
    keys.push(key);
    textFields.push(createEditField(key, item[key], div));
  }
  submitButton.addEventListener("click", async () => {
    await submitItemChanges(keys, textFields);
    const products = await getInventory();
    reloadInventory(products);
  });
}

async function deleteElement(item) {
  const httpResponse = await fetch(`/api/inventory/${item.id}`, {
    method: "DELETE",
  });
  const products = await getInventory();
  reloadInventory(products);
}

async function showItem(item) {
  const inventoryDiv = document.getElementById("inventory");
  const itemDiv = createItemDiv(inventoryDiv, item.id);
  const editButton = createButton("Edit", itemDiv);
  const deleteButton = createButton("Delete!", itemDiv);
  const itemInfo = document.createElement("ul");
  itemDiv.appendChild(itemInfo);
  fillItemInfoList(item, itemInfo);
  editButton.addEventListener("click", async () => {
    await editItem(item, itemDiv);
  });
  deleteButton.addEventListener("click", async () => {
    await deleteElement(item);
  });
}

async function showInventory(products) {
  const inventoryDiv = document.createElement("div");
  inventoryDiv.id = "inventory";
  document.getElementById("root").appendChild(inventoryDiv);
  products.forEach(async (item) => {
    await showItem(item);
  });
}

async function handleSearchButton() {
  const search = document.getElementById("searchInput").value.toLowerCase();
  const products = await getInventory();
  const filteredProducts = products.filter(product => product.name.toLowerCase().includes(search));
  reloadInventory(filteredProducts);
}

async function handleProductButton() {
  if(document.getElementById("newProductFormDiv")) document.getElementById("newProductFormDiv").remove();
  document.getElementById("inventory").insertAdjacentHTML("beforebegin", createNewProductForm());
  const newProductForm = document.getElementById("newProductForm");
  newProductForm.addEventListener("submit", handleNewProductSubmit);
}

async function handleNewProductSubmit(event) {
  event.preventDefault();
  const form = event.target;

  const newProduct = {
    name: form.elements["name"].value,
    price: parseInt(form.elements["price"].value),
    stock: form.elements["stock"].value,
    categories: form.elements["category"].value.split(",")
  }

  await postNewProduct(newProduct);
  event.target.parentElement.remove();
  const products = await getInventory();
  reloadInventory(products);
  document.getElementById("searchInput").value = "";
}

async function main() {
  const products = await getInventory();
  const searchButton = document.getElementById("searchButton");
  const newProductButton = document.getElementById("newProductButton");
  const productsPageButton = document.getElementById("products-page");

  searchButton.addEventListener("click", handleSearchButton);
  newProductButton.addEventListener("click", handleProductButton);
  productsPageButton.addEventListener("click", () => {
    window.location.href = "/";
  })

  showInventory(products);
}

main();