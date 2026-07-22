const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
    addCustomer,
    getCustomers,
    getCustomerById,
    updateCustomer,
    deleteCustomer
} = require("../controllers/customerController");

// Add Customer
router.post("/", verifyToken, addCustomer);

// Get All Customers
router.get("/", verifyToken, getCustomers);

// Get Customer By ID
router.get("/:id", verifyToken, getCustomerById);

// Update Customer
router.put("/:id", verifyToken, updateCustomer);

// Delete Customer
router.delete("/:id", verifyToken, deleteCustomer);

module.exports = router;