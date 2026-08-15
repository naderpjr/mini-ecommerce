const express = require("express");
const path = require("path");

const app = express();

const PORT = 3000;

//middleware
app.use(express.json());

//server static file
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/products", (req, res) => {

    const products = [
        {
            id: 1,
            name: "MacBook Pro",
            price: 1800
        },
        {
            id: 2,
            name: "Mechanical Keyboard",
            price: 120
        },
        {
            id: 3,
            name: "Wireless Mouse",
            price: 60
        }
    ];

    res.json(products);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
})