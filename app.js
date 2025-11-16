// app.js (replace existing file)
const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const session = require("express-session");
const expressLayouts = require("express-ejs-layouts");

const authRoutes = require("./routes/auth");
const shopRoutes = require("./routes/shop");

const app = express();
const PORT = process.env.PORT || 3000;

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// express-ejs-layouts setup
app.use(expressLayouts);
app.set("layout", "layout"); // looks for views/layout.ejs

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

// Session
app.use(
  session({
    secret: "mini-ecom-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 }, // 1 hour
  })
);

// Expose session/user/cart to views
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  res.locals.cart = req.session.cart || { items: [] };
  next();
});

// Routes
app.use("/auth", authRoutes);
app.use("/", shopRoutes);

// 404
app.use((req, res) => {
  res.status(404).send("Page not found");
});

app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
