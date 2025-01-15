import express from "express";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { readFile, writeFile } from "node:fs/promises";
import { json } from "node:stream/consumers";

import { getAllProducts } from "./businessLogic.js";
import { findItemsByCategory } from "./businessLogic.js";
import { findItemsById } from "./businessLogic.js";
import { addItem } from "./businessLogic.js";
import { updateItemData } from "./businessLogic.js";
import { buying } from "./businessLogic.js";
import { deleteItem } from "./businessLogic.js";
import { getAvailableProducts } from "./businessLogic.js";

const PORT = 8080;

const app = express();
app.use(express.json());

const __dirname = dirname(fileURLToPath(import.meta.url));
app.use(express.static(join(__dirname, "../client")));
const dataJsonPath = join(__dirname, "data.json");

app.get("/shopping-cart", (req, res) => {
  res.sendFile(join(__dirname, "../client/shoppingcart.html"));
});

app.get("/api/editor", (req, res) => {
  res.sendFile(join(__dirname, "../client/editor.html"));
});

app.get("/", (req, res) => {
  res.sendFile(join(__dirname, "../client/index.html"));
});

app.get("/all", async (req, res) => {
  const inventory = await getAllProducts(dataJsonPath);
  res.send(inventory);
});

app.get("/stock", async (req, res) => {
  const inStock = await getAvailableProducts(dataJsonPath);
  if (!inStock) {
    res.status(404);
    res.send({
      error: "Everything is out of stock!",
    });
  } else {
    res.json(inStock);
  }
});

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

app.patch(`/buy/:id`, async (req, res) => {
  const id = parseInt(req.params.id);
  const amount = parseInt(req.body);
  const afterBuy = await buying(id, amount, dataJsonPath);
  if (!afterBuy) {
    res.send({
      error: `We are sorry, there is not enough products in stock. Please try again latter`,
    });
    return;
  }
  res.json(afterBuy);
});

app.post(`/api/inventory`, async (req, res) => {
  const item = req.body;
  // addItem is empty
  await addItem(item, dataJsonPath);

  res.status(201);
});

app.patch(`/api/inventory/:id`, async (req, res) => {
  const id = parseInt(req.params.id);
  const newData = req.body;
  const updateItem = await updateItemData(id, newData, dataJsonPath);
  if (!updateItem) {
    res.status(404);
    res.send({ error: `Item with ID: ${id} can not found.` });
    return;
  }
  res.json(updateItem);
});

app.delete(`/api/inventory/:id`, async (req, res) => {
  const id = parseInt(req.params.id);
  const deletedItem = await deleteItem(id, dataJsonPath);
  if (!deletedItem) {
    res.status(404);
    res.send({ error: `Item with ID: ${id} can not found.` });
    return;
  }
  res.status(204);
  res.json(); //this is needed, otherwise status code is not sent
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
