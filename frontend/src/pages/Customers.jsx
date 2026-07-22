import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Customers() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const res = await API.get("/customers");
      setCustomers(res.data.customers || []);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch customers");
    }
  };

  const deleteCustomer = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this customer?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/customers/${id}`);
      alert("Customer Deleted Successfully");
      fetchCustomers();
    } catch (error) {
      console.error(error);
      alert("Failed to delete customer");
    }
  };

  return (
    <>
      <Navbar />

      <div className="d-flex">
        <Sidebar />

        <div className="container mt-4">

          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>Customer Management</h2>

            <Link
              to="/customers/add"
              className="btn btn-primary"
            >
              + Add Customer
            </Link>
          </div>

          <table className="table table-bordered table-hover shadow">

            <thead className="table-dark">

              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Mobile</th>
                <th>Email</th>
                <th>Business</th>
                <th>Status</th>
                <th width="180">Action</th>
              </tr>

            </thead>

            <tbody>

              {customers.length > 0 ? (

                customers.map((customer) => (

                  <tr key={customer.id}>

                    <td>{customer.id}</td>

                    <td>{customer.customer_name}</td>

                    <td>{customer.mobile}</td>

                    <td>{customer.email}</td>

                    <td>{customer.business_name}</td>

                    <td>{customer.status}</td>

                    <td>

                      <Link
                        to={`/customers/edit/${customer.id}`}
                        className="btn btn-warning btn-sm me-2"
                      >
                        Edit
                      </Link>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteCustomer(customer.id)}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td colSpan="7" className="text-center">
                    No Customers Found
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

export default Customers;