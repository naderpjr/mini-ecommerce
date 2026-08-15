import express from "express";

import {
    getProducts,
    createProduct
} from "../controllers/product.controller.js";

import {
    validateProduct
} from "../middleware/validate.middleware.js";

const router = express.Router();

router.get("/", getProducts);
router.post("/", validateProduct, createProduct);

export default router;