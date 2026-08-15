import {
    getAllProducts,
    createProduct as createProductService
} from "../services/product.service.js";

export const getProducts = async (req, res) => {
    try {
        const products = await getAllProducts();

        res.json(products);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};

export const createProduct = async (req, res) => {
    try {
        const { name, description, price, stock } = req.body;

        const productId = await createProductService({
            name, description, price, stock
        });

        res.status(201).json({
            message: "Product created successfully",
            productId
        })
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Internal server error"
        })
    }
}