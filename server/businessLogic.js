import { readFile, writeFile } from "node:fs/promises";

export async function getAllProducts(path) {
  const rawData = await readFile(path);
  const data = JSON.parse(rawData);
  return data;
}

export async function getAvailableProducts(path) {
  const inventory = await getAllProducts(path);
  const availableProducts = inventory.filter(
    (product) => product.stock === "In Stock"
  );
  if (availableProducts.length === 0) return null;
  return availableProducts;
}

//if items there are no Items in the category, RETURN NULL!
export async function findItemsByCategory(path) {
  const items = null;

  return items;
}

export async function buying(id, amount, path) {
  // if amount exceeds invenotry amount, return null

  return null;
}

//if  there is no Item in with this id, RETURN NULL!
export async function findItemsById(path) {
  const items = null;

  return items;
}

export async function addItem(item, path) {
  // adding ID has to happen here, its the only way to make sure its unique
}

export async function updateItemData(id, newUserData, path) {
  // if no item is found with this id, return null;
  return null;
}

export async function deleteItem(id, path) {
  // if no item is found with this id, return null;
  return null;
}
