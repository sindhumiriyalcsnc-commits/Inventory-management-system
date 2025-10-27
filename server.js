const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Aishwarya@0509",  // put your MySQL password here
  database: "inventory_db"
});

db.connect((err) => {
  if (err) throw err;
  console.log("✅ MySQL connected...");
});
// Get all products
app.get("/products", (req, res) => {
  db.query("SELECT * FROM products", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// Add a new product
app.post("/products", (req, res) => {
  const { name, category, quantity, price } = req.body;
  db.query(
    "INSERT INTO products (name, category, quantity, price) VALUES (?, ?, ?, ?)",
    [name, category, quantity, price],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json({ id: result.insertId, name, category, quantity, price });
    }
  );
});

// Delete a product
app.delete("/products/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM products WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Product deleted" });
  });
});

// Update a product
app.put("/products/:id", (req, res) => {
  const { id } = req.params;
  const { name, category, quantity, price } = req.body;
  db.query(
    "UPDATE products SET name=?, category=?, quantity=?, price=? WHERE id=?",
    [name, category, quantity, price, id],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json({ id, name, category, quantity, price });
    }
  );
});

app.get("/", (req, res) => {
  res.send("Backend is running!");
});

app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
