const pool = require("../config/db");

const createEmployee = async (employee) => {
    const { name, email, phone, role, salary } = employee;

    const result = await pool.query(
        `INSERT INTO employees(name,email,phone,role,salary)
         VALUES($1,$2,$3,$4,$5)
         RETURNING *`,
        [name, email, phone, role, salary]
    );

    return result.rows[0];
};


const getEmployees = async () => {
    const result = await pool.query(
        "SELECT * FROM employees ORDER BY id DESC"
    );

    return result.rows;
};


module.exports = {
    createEmployee,
    getEmployees
};