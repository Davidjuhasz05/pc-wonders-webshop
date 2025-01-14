import express from "express";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { readFile, writeFile } from "node:fs/promises";
import { json } from "node:stream/consumers";

const app = express();
app.use(express.json());


app.listen(8080, () => {
    console.log("Server running on http://localhost:8080");
  });