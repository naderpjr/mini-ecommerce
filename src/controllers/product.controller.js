import {
    getAllProducts,
    createProduct as createProductService
} from "../services/product.service.js";

export const getProducts = async (req, res) => {

    const products = await getAllProducts();

    res.json(products);
};

export const createProduct = async (req, res) => {

    const { name, description, price, stock } = req.body;

    const productId = await createProductService({
        name, description, price, stock
    });

    res.status(201).json({
        message: "Product created successfully",
        productId
    })

}