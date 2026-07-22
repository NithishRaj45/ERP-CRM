import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import API from "../services/api";

function Employees() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await API.get("/employees");
      setEmployees(res.data.employees || []);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteEmployee = async (id) => {
    if (!window.confirm("Delete this employee?")) return;

    try {
      await API.delete(`/employees/${id}`);
      alert("Employee Deleted Successfully");
      fetchEmployees();
    } catch (error) {
      console.error(error);
      alert("Delete Failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="d-flex">

        <Sidebar />

        <div className="container mt-4">

          <div className="d-flex justify-content-between mb-3">

            <h2>Employee Management</h2>

            <Link
              to="/employees/add"
              className="btn btn-primary"
            >
              + Add Employee
            </Link>

          </div>

          <table className="table table-bordered table-hover">

            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Salary</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {employees.length > 0 ? (

                employees.map((emp) => (

                  <tr key={emp.id}>

                    <td>{emp.id}</td>

                    <td>{emp.name}</td>

                    <td>{emp.email}</td>

                    <td>{emp.department}</td>

                    <td>₹ {emp.salary}</td>

                    <td>

                      <Link
                        to={`/employees/edit/${emp.id}`}
                        className="btn btn-warning btn-sm me-2"
                      >
                        Edit
                      </Link>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteEmployee(emp.id)}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td colSpan="6" className="text-center">
                    No Employees Found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>
    </>
  );
}

export default Employees;