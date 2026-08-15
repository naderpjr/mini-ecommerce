import { AppError } from "./AppError.js";

export const validateProduct = (req, res, next) => {
    const { name, price, stock } = req.body;

    if (!name || typeof name !== "string") {
        return next(
            new AppError("Product name is Required", 400)
        )
    }


    if (price === undefined || typeof price !== "number") {

        return next(
            new AppError(
                "Price must be a number",
                400
            )
        );

    }


    if (price < 0) {

        return next(
            new AppError(
                "Price cannot be negative",
                400
            )
        );

    }


    if (
        stock !== undefined &&
        (!Number.isInteger(stock) || stock < 0)
    ) {

        return next(
            new AppError(
                "Stock must be a positive integer",
                400
            )
        );

    }


    next();

}