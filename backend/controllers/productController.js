const pool = require("../config/db");

// Add Product
const addProduct = async (req, res) => {
    try {
        const {
            product_name,
            sku,
            category,
            price,
            stock_quantity
        } = req.body;

        const existing = await pool.query(
            "SELECT * FROM products WHERE sku = $1",
            [sku]
        );

        if (existing.rows.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Product already exists."
            });
        }

        await pool.query(
            `INSERT INTO products
            (product_name, sku, category, price, stock_quantity)
            VALUES ($1,$2,$3,$4,$5)`,
            [
                product_name,
                sku,
                category,
                price,
                stock_quantity
            ]
        );

        res.status(201).json({
            success: true,
            message: "Product added successfully."
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

// Get Products
const getProducts = async (req, res) => {
    try {

        const result = await pool.query(
            "SELECT * FROM products ORDER BY id ASC"
        );

        res.json({
            success: true,
            products: result.rows
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

// Get Product By ID
const getProductById = async (req, res) => {
    try {

        const { id } = req.params;

        const result = await pool.query(
            "SELECT * FROM products WHERE id=$1",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Product not found."
            });
        }

        res.json({
            success: true,
            product: result.rows[0]
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

// Update Product
const updateProduct = async (req, res) => {
    try {

        const { id } = req.params;

        const {
            product_name,
            sku,
            category,
            price,
            stock_quantity
        } = req.body;

        await pool.query(
            `UPDATE products
             SET product_name=$1,
                 sku=$2,
                 category=$3,
                 price=$4,
                 stock_quantity=$5
             WHERE id=$6`,
            [
                product_name,
                sku,
                category,
                price,
                stock_quantity,
                id
            ]
        );

        res.json({
            success: true,
            message: "Product updated successfully."
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

// Delete Product
const deleteProduct = async (req, res) => {
    try {

        const { id } = req.params;

        await pool.query(
            "DELETE FROM products WHERE id=$1",
            [id]
        );

        res.json({
            success: true,
            message: "Product deleted successfully."
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

module.exports = {
    addProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
};