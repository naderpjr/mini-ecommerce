require("dotenv").config();

const express = require("express");
const path = require("path");

const db = require("./db");

const app = express();

const PORT = process.env.PORT || 3000;

//middleware
app.use(express.json());

//server static file
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/products", async (req, res) => {

    try {

        const [products] = await db.query(
            "SELECT * FROM products"
        );
        res.json(products);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Database error"
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
})