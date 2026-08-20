import express from "express";

import {
    getProducts,
    createProduct
} from "../controllers/product.controller.js";

import {
    validate
} from "../middleware/validate.middleware.js";

import { asyncHandler } from "../middleware/asyncHandler.js";

import { createProductSchema } from "../schemas/product.schema.js";



const router = express.Router();

router.get("/", asyncHandler(getProducts));

router.post("/", validate(createProductSchema), asyncHandler(createProduct));

export default router;