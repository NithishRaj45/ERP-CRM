import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import API from "../services/api";

function Dashboard() {
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [challans, setChallans] = useState([]);

  useEffect(() => {
    fetchCustomers();
    fetchProducts();
    fetchEmployees();
    fetchChallans();
  }, []);

  const fetchCustomers = async () => {
    try {
      const res = await API.get("/customers");
      setCustomers(res.data.customers || []);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data.products || []);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchEmployees = async () => {
    try {
      const res = await API.get("/employees");
      setEmployees(res.data.employees || []);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchChallans = async () => {
    try {
      const res = await API.get("/challans");
      setChallans(res.data.challans || []);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="d-flex">
        <Sidebar />

        <div className="container mt-4">
          <h2>Dashboard</h2>

          <div className="row mt-4">

            <div className="col-md-3">
              <div className="card shadow text-center p-3">
                <h5>Customers</h5>
                <h2>{customers.length}</h2>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow text-center p-3">
                <h5>Products</h5>
                <h2>{products.length}</h2>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow text-center p-3">
                <h5>Employees</h5>
                <h2>{employees.length}</h2>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow text-center p-3">
                <h5>Challans</h5>
                <h2>{challans.length}</h2>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;