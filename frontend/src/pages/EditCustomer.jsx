import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import API from "../services/api";

function EditCustomer() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState({
    customer_name: "",
    mobile: "",
    email: "",
    business_name: "",
    gst_number: "",
    customer_type: "",
    address: "",
    status: "",
    follow_up_date: "",
    notes: ""
  });

useEffect(() => {
  const fetchCustomer = async () => {
    try {
      const res = await API.get(`/customers/${id}`);
      setCustomer(res.data.customer);
    } catch (error) {
      console.log(error);
    }
  };

  fetchCustomer();
}, [id]);

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await API.put(`/customers/${id}`, customer);

      alert("Customer Updated Successfully");

      navigate("/customers");

    } catch (error) {
      console.log(error);
      alert("Update Failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="d-flex">

        <Sidebar />

        <div className="container mt-4">

          <h2>Edit Customer</h2>

          <form onSubmit={handleSubmit}>

            <input
              className="form-control mb-3"
              name="customer_name"
              value={customer.customer_name}
              onChange={handleChange}
              placeholder="Customer Name"
            />

            <input
              className="form-control mb-3"
              name="mobile"
              value={customer.mobile}
              onChange={handleChange}
              placeholder="Mobile"
            />

            <input
              className="form-control mb-3"
              name="email"
              value={customer.email}
              onChange={handleChange}
              placeholder="Email"
            />

            <input
              className="form-control mb-3"
              name="business_name"
              value={customer.business_name}
              onChange={handleChange}
              placeholder="Business Name"
            />

            <textarea
              className="form-control mb-3"
              name="address"
              value={customer.address}
              onChange={handleChange}
              placeholder="Address"
            />

            <button className="btn btn-success">
              Update Customer
            </button>

          </form>

        </div>

      </div>
    </>
  );
}

export default EditCustomer;