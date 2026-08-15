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


app.post("/api/products", async (req, res) => {

    try {

        const {
            name,
            description,
            price,
            stock
        } = req.body;


        

        if (!name || !price) {
            return res.status(400).json({
                message: "Name and price are required"
            });
        }


        if (price < 0) {
            return res.status(400).json({
                message: "Price cannot be negative"
            });
        }


        if (stock < 0) {
            return res.status(400).json({
                message: "Stock cannot be negative"
            });
        }


        

        const [result] = await db.execute(
            `
            INSERT INTO products
            (name, description, price, stock)
            VALUES (?, ?, ?, ?)
            `,
            [
                name,
                description || null,
                price,
                stock || 0
            ]
        );


        res.status(201).json({
            message: "Product created successfully",
            productId: result.insertId
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Internal server error"
        });
    }

});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
})