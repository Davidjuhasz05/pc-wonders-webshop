import express from "express";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { readFile, writeFile } from "node:fs/promises";
import { json } from "node:stream/consumers";

const PORT = 8080;

const app = express();
app.use(express.json());

const __dirname = dirname(fileURLToPath(import.meta.url));
app.use(express.static(join(__dirname, "../client")));
const dataJsonPath = join(__dirname, "data.json");

async function getAllProducts(path) {
  const rawData = await readFile(path);
  const data = JSON.parse(rawData);
  return data;
}

app.get("/all", async (req, res) => {
  const inventory = await getAllProducts(dataJsonPath);
  res.send(inventory);
});

async function getAvailableProducts() {
  const inventory = await getAllProducts(dataJsonPath);
  const availableProducts = inventory.filter(product => product.stock === "In Stock");
  return availableProducts;
}

app.get("/stock", async (req, res) => {
  const inStock = await getAvailableProducts();
  res.send(inStock);
});

//if items there are no Items in the category, RETURN NULL!
async function findItemsByCategory(path) {
  const items = null;

  return items;
}

app.get("/category/:category", async (req, res) => {
  const category = req.params.category;
  //findItemsByCategory function is empty
  const items = await findItemsByCategory(dataJsonPath);
  // if items can not be found, null is returned, and will send a 404 status code
  if (!items) {
    res.status(404);
    res.send({
      error: `There are no items in the following category: ${category}. Please try something else.`,
    });
  } else {
    res.json(items);
  }
});

//if  there is no Item in with this id, RETURN NULL!
async function findItemsById(path) {
  const items = null;

  return items;
}

app.get("/item/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  //findItemsById function is empty
  const item = await findItemsById(dataJsonPath);
  // if item can not be found, null is returned, and will send a 404 status code
  if (!item) {
    res.status(404);
    res.send({
      error: `There is no Item with the following ID: ${id}. Please try something else.`,
    });
  } else {
    res.json(item);
  }
});

async function addItem(item, path) {
  // adding ID has to happen here, its the only way to make sure its unique
}

app.post(`/api/inventory`, async (req, res) => {
  const item = req.body;
  // addItem is empty
  await addItem(item, dataJsonPath);

  res.status(201);
});

app.get("/shopping-cart", (req, res) => {
  res.sendFile(join(__dirname, "../client/shoppingcart.html"));
});

app.get("/api/editor", (req, res) => {
  res.sendFile(join(__dirname, "../client/editor.html"));
});

app.get("/", (req, res) => {
  res.sendFile(join(__dirname, "../client/index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
