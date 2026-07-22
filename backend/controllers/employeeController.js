const pool = require("../config/db");

// Add Employee
const addEmployee = async (req, res) => {
    try {
        const {
            employee_name,
            email,
            phone,
            department,
            designation,
            salary,
            joining_date,
            status
        } = req.body;

        const existing = await pool.query(
            "SELECT * FROM employees WHERE email = $1",
            [email]
        );

        if (existing.rows.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Employee already exists."
            });
        }

        await pool.query(
            `INSERT INTO employees
            (employee_name,email,phone,department,designation,salary,joining_date,status)
            VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
            [
                employee_name,
                email,
                phone,
                department,
                designation,
                salary,
                joining_date,
                status
            ]
        );

        res.status(201).json({
            success: true,
            message: "Employee added successfully."
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

// Get All Employees
const getEmployees = async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM employees ORDER BY id ASC"
        );

        res.json({
            success: true,
            employees: result.rows
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

// Get Employee By ID
const getEmployeeById = async (req, res) => {
    try {

        const { id } = req.params;

        const result = await pool.query(
            "SELECT * FROM employees WHERE id=$1",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Employee not found."
            });
        }

        res.json({
            success: true,
            employee: result.rows[0]
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

// Update Employee
const updateEmployee = async (req, res) => {
    try {

        const { id } = req.params;

        const {
            employee_name,
            email,
            phone,
            department,
            designation,
            salary,
            joining_date,
            status
        } = req.body;

        await pool.query(
            `UPDATE employees
             SET employee_name=$1,
                 email=$2,
                 phone=$3,
                 department=$4,
                 designation=$5,
                 salary=$6,
                 joining_date=$7,
                 status=$8
             WHERE id=$9`,
            [
                employee_name,
                email,
                phone,
                department,
                designation,
                salary,
                joining_date,
                status,
                id
            ]
        );

        res.json({
            success: true,
            message: "Employee updated successfully."
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

// Delete Employee
const deleteEmployee = async (req, res) => {
    try {

        const { id } = req.params;

        await pool.query(
            "DELETE FROM employees WHERE id=$1",
            [id]
        );

        res.json({
            success: true,
            message: "Employee deleted successfully."
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

module.exports = {
    addEmployee,
    getEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee
};