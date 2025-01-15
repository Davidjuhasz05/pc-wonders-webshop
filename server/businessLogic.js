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

export async function findItemsByCategory(category, path) {
  const rawData = await readFile(path);
  const data = JSON.parse(rawData);
  const items = data.filter(item => item.categories.includes(category));

  return items.length === 0 ? null : items;
}

export async function buying(id, path) {
  const rawData = await readFile(path);
  const data = JSON.parse(rawData);
  const product = data.find(item => item.id === id);
  if(!product){
    return null;
  }

  return product.stock === "In Stock" ? product : null;
}

export async function findItemById(id, path) {
  const rawData = await readFile(path);
  const data = JSON.parse(rawData);
  const product = data.find(item => item.id === id);

  return product === undefined ? null : product;
}

export function generateUniqueId(products) {
  const productIds = products.map(product => product.id);
  let newId = 0;
  while (productIds.includes(newId)) {
      newId++;
  }

  return newId;
}

export async function addItem(item, path) {
  const rawData = await readFile(path);
  const data = JSON.parse(rawData);
  const id = generateUniqueId(data);
  const newProduct = Object.assign({id: id}, item);

  data.push(newProduct);
  data.sort((a, b) => a.id - b.id);

  const contentToSave = JSON.stringify(data, null, 2);
  await writeFile(path, contentToSave);
}

export async function updateItemData(id, newUserData, path) {
  const rawData = await readFile(path);
  const data = JSON.parse(rawData);
  const product = data.find(item => item.id === id);
  if(!product){
    return null;
  }

  const updatedProduct = Object.assign(product, newUserData);
  const updatedData = data.map(product => product.id === id ? updatedProduct : product);
  const contentToSave = JSON.stringify(updatedData, null, 2);
  await writeFile(path, contentToSave);

  return updatedProduct;
}

export async function deleteItem(id, path) {
  const rawData = await readFile(path);
  const data = JSON.parse(rawData);
  const product = data.find(item => item.id === id);
  if(!product){
    return null;
  }

  const deletedItem = data.splice(data.indexOf(product), 1);
  const contentToSave = JSON.stringify(data, null, 2);
  await writeFile(path, contentToSave);

  return deletedItem;
}

export async function clearCart(path) {
  const contentToSave = JSON.stringify([], null, 2);
  await writeFile(path, contentToSave);
}
