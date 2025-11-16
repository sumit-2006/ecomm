const express = require("express");
const router = express.Router();
const products = require("../data/products");

// Home - show products
router.get("/", (req, res) => {
  res.render("index", { products });
});

// Product detail
router.get("/product/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const product = products.find((p) => p.id === id);
  if (!product) return res.status(404).send("Product not found");
  res.render("product", { product });
});

// Add to cart (AJAX)
router.post("/cart/add", (req, res) => {
  const { productId, qty } = req.body;
  const id = parseInt(productId, 10);
  const quantity = Math.max(1, parseInt(qty || 1, 10));
  const product = products.find((p) => p.id === id);
  if (!product) return res.status(404).json({ error: "Product not found" });

  if (!req.session.cart) req.session.cart = { items: [] };
  const cart = req.session.cart;
  const existing = cart.items.find((i) => i.product.id === id);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.items.push({ product, quantity });
  }
  req.session.cart = cart;
  res.json({ success: true, cart });
});

// Remove from cart
router.post("/cart/remove", (req, res) => {
  const { productId } = req.body;
  const id = parseInt(productId, 10);
  if (!req.session.cart)
    return res.json({ success: true, cart: { items: [] } });
  req.session.cart.items = req.session.cart.items.filter(
    (i) => i.product.id !== id
  );
  res.json({ success: true, cart: req.session.cart });
});

// View cart
router.get("/cart", (req, res) => {
  const cart = req.session.cart || { items: [] };
  const total = cart.items.reduce(
    (sum, it) => sum + it.product.price * it.quantity,
    0
  );
  res.render("cart", { cart, total });
});

module.exports = router;
