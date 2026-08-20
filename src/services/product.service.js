import db from "../config/db.js";

export const getAllProducts = async () => {
    const [products] = await db.execute(
        `
        SELECT
            id,
            name,
            description,
            price,
            stock,
            created_at
        FROM products
        ORDER BY created_at DESC
        `
    );

    return products;


};

export const createProduct = async ({
    name,
    description,
    price,
    stock
}) => {
    const [result] = await db.execute(
        `
        INSERT INTO products (name, description, price, stock)
        VALUES (?, ?, ?, ?)
        `,
        [
            name,
            description || null,
            price,
            stock || 0
        ]
    );

    return result.insertId;
}