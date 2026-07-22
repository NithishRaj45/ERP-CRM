import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import API from "../services/api";

function AddCustomer() {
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

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/customers", customer);

      alert("Customer Added Successfully");

      navigate("/customers");

    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to Add Customer");
    }
  };

  return (
    <>
      <Navbar />

      <div className="d-flex">

        <Sidebar />

        <div className="container mt-4">

          <h2 className="mb-4">Add Customer</h2>

          <form onSubmit={handleSubmit}>

            <div className="row">

              <div className="col-md-6 mb-3">
                <label>Customer Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="customer_name"
                  value={customer.customer_name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label>Mobile</label>
                <input
                  type="text"
                  className="form-control"
                  name="mobile"
                  value={customer.mobile}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label>Email</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={customer.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label>Business Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="business_name"
                  value={customer.business_name}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label>GST Number</label>
                <input
                  type="text"
                  className="form-control"
                  name="gst_number"
                  value={customer.gst_number}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label>Customer Type</label>
                <select
                  className="form-control"
                  name="customer_type"
                  value={customer.customer_type}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  <option value="Retail">Retail</option>
                  <option value="Wholesale">Wholesale</option>
                </select>
              </div>

              <div className="col-md-12 mb-3">
                <label>Address</label>
                <textarea
                  className="form-control"
                  name="address"
                  value={customer.address}
                  onChange={handleChange}
                ></textarea>
              </div>

              <div className="col-md-6 mb-3">
                <label>Status</label>
                <select
                  className="form-control"
                  name="status"
                  value={customer.status}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  <option value="Lead">Lead</option>
                  <option value="Customer">Customer</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="col-md-6 mb-3">
                <label>Follow Up Date</label>
                <input
                  type="date"
                  className="form-control"
                  name="follow_up_date"
                  value={customer.follow_up_date}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-12 mb-3">
                <label>Notes</label>
                <textarea
                  className="form-control"
                  name="notes"
                  value={customer.notes}
                  onChange={handleChange}
                ></textarea>
              </div>

            </div>

            <button className="btn btn-success">
              Save Customer
            </button>

            <button
              type="button"
              className="btn btn-secondary ms-2"
              onClick={() => navigate("/customers")}
            >
              Cancel
            </button>

          </form>

        </div>

      </div>
    </>
  );
}

export default AddCustomer;