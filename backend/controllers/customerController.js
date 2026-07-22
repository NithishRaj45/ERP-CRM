const pool = require("../config/db");

// ============================
// Add Customer
// ============================
const addCustomer = async (req, res) => {
    try {
        const {
            customer_name,
            mobile,
            email,
            business_name,
            gst_number,
            customer_type,
            address,
            status,
            follow_up_date,
            notes
        } = req.body;

        // Check if customer already exists
        const existingCustomer = await pool.query(
            "SELECT * FROM customers WHERE email = $1",
            [email]
        );

        if (existingCustomer.rows.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Customer already exists."
            });
        }

        // Insert customer
        await pool.query(
            `INSERT INTO customers
            (customer_name, mobile, email, business_name, gst_number,
            customer_type, address, status, follow_up_date, notes)
            VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
            [
                customer_name,
                mobile,
                email,
                business_name,
                gst_number,
                customer_type,
                address,
                status,
                follow_up_date,
                notes
            ]
        );

        res.status(201).json({
            success: true,
            message: "Customer added successfully."
        });

    } catch (error) {
        console.error("Add Customer Error:", error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

// ============================
// Get All Customers
// ============================
const getCustomers = async (req, res) => {
    try {

        const result = await pool.query(
            "SELECT * FROM customers ORDER BY id ASC"
        );

        res.status(200).json({
            success: true,
            customers: result.rows
        });

    } catch (error) {

        console.error("Get Customers Error:", error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

// ============================
// Get Customer By ID
// ============================
const getCustomerById = async (req, res) => {
    try {

        const { id } = req.params;

        const result = await pool.query(
            "SELECT * FROM customers WHERE id = $1",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Customer not found."
            });
        }

        res.status(200).json({
            success: true,
            customer: result.rows[0]
        });

    } catch (error) {

        console.error("Get Customer Error:", error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

// ============================
// Update Customer
// ============================
const updateCustomer = async (req, res) => {
    try {

        const { id } = req.params;

        const {
            customer_name,
            mobile,
            email,
            business_name,
            gst_number,
            customer_type,
            address,
            status,
            follow_up_date,
            notes
        } = req.body;

        const result = await pool.query(
            `UPDATE customers
             SET customer_name=$1,
                 mobile=$2,
                 email=$3,
                 business_name=$4,
                 gst_number=$5,
                 customer_type=$6,
                 address=$7,
                 status=$8,
                 follow_up_date=$9,
                 notes=$10
             WHERE id=$11`,
            [
                customer_name,
                mobile,
                email,
                business_name,
                gst_number,
                customer_type,
                address,
                status,
                follow_up_date,
                notes,
                id
            ]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Customer not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Customer updated successfully."
        });

    } catch (error) {

        console.error("Update Customer Error:", error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

// ============================
// Delete Customer
// ============================
const deleteCustomer = async (req, res) => {
    try {

        const { id } = req.params;

        const result = await pool.query(
            "DELETE FROM customers WHERE id=$1",
            [id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Customer not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Customer deleted successfully."
        });

    } catch (error) {

        console.error("Delete Customer Error:", error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

module.exports = {
    addCustomer,
    getCustomers,
    getCustomerById,
    updateCustomer,
    deleteCustomer
};