import express from "express";

import {
    getProducts,
    createProduct
} from "../controllers/product.controller.js";

import {
    validateProduct
} from "../middleware/validate.middleware.js";

import { asyncHandler } from "../middleware/asyncHandler.js";

const router = express.Router();

router.get("/", asyncHandler(getProducts));

router.post("/", validateProduct, asyncHandler(createProduct));

export default router;