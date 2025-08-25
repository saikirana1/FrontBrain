import express from "express";
import { PrismaClient } from "../database/generated/prisma/index.js";

import cors from "cors";

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

app.post("/products", async (req, res) => {
  try {
    const { name, price, userId } = req.body;
    console.log(req);

    const product = await prisma.product.create({
      data: {
        name,
        price: parseFloat(price), // convert string to float
        userId: userId ? parseInt(userId) : null, // convert string to int
      },
    });

    console.log(product);
    res.json(product);
  } catch (error) {
    console.log("i am error", error);
    res.status(500).json({ error: error.message });
  }
});

app.get("/products", async (req, res) => {
  try {
    const products = await prisma.product.findMany();
    res.json(products);
    console.log(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
app.put("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, userId } = req.body;
    const updatedProduct = await prisma.product.update({
      where: { id: parseInt(id) },
      data: {
        name,
        price: parseFloat(price),
        userId: userId ? parseInt(userId) : null,
      },
    });
    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.patch("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updatedProduct = await prisma.product.update({
      where: { id: parseInt(id) },
      data: req.body, // only updates given fields
    });
    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.product.delete({
      where: { id: parseInt(id) },
    });
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ GET - Get Single Product by ID
app.get("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const product = await prisma.product.findUnique({
      where: { id: parseInt(id) },
    });
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    console.log(product);
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(4000, () =>
  console.log("🚀 Server running on http://localhost:4000"),
);
