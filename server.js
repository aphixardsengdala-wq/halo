const express = require("express");
const cors = require("cors");

const app = express();

// Enable CORS
app.use(cors());

// Parse JSON & form data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CONNECT TO DATABASE (CORRECT)
const db = require("./app/models/db");

// Default route
app.get("/", (req, res) => {
    res.json({ message: "Welcome to NodeJS + Express + MySQL API." });
});

// ROUTES
require("./app/routes/product.route.js")(app);
require("./app/routes/category.route")(app);
require("./app/routes/user.route")(app);
// Fruits route



// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
