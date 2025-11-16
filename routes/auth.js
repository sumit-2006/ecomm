const express = require("express");
const router = express.Router();

// Very simple in-memory user store
const users = [];

// GET register
router.get("/register", (req, res) => {
  res.render("register");
});

// POST register
router.post("/register", (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.render("register", { error: "All fields are required" });
  }
  if (users.find((u) => u.email === email)) {
    return res.render("register", { error: "Email already registered" });
  }
  const user = { id: users.length + 1, name, email, password };
  users.push(user);
  req.session.user = { id: user.id, name: user.name, email: user.email };
  req.session.cart = { items: [] };
  res.redirect("/");
});

// GET login
router.get("/login", (req, res) => {
  res.render("login");
});

// POST login
router.post("/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) {
    return res.render("login", { error: "Invalid credentials" });
  }
  req.session.user = { id: user.id, name: user.name, email: user.email };
  if (!req.session.cart) req.session.cart = { items: [] };
  res.redirect("/");
});

// Logout
router.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) return res.redirect("/");
    res.render("logout");
  });
});

module.exports = router;
