import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import API from "../services/api";

function Challans() {
  const [challans, setChallans] = useState([]);

  useEffect(() => {
    fetchChallans();
  }, []);

  const fetchChallans = async () => {
    try {
      const res = await API.get("/challans");
      setChallans(res.data.challans || []);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteChallan = async (id) => {
    if (!window.confirm("Delete this challan?")) return;

    try {
      await API.delete(`/challans/${id}`);
      alert("Challan Deleted Successfully");
      fetchChallans();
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

          <div className="d-flex justify-content-between mb-3">

            <h2>Sales Challans</h2>

            <Link
              to="/challans/add"
              className="btn btn-primary"
            >
              + New Challan
            </Link>

          </div>

          <table className="table table-bordered">

            <thead className="table-dark">

              <tr>
                <th>ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Total</th>
                <th>Action</th>
              </tr>

            </thead>

            <tbody>

              {challans.length > 0 ? (

                challans.map((item) => (

                  <tr key={item.id}>

                    <td>{item.id}</td>

                    <td>{item.customer_name}</td>

                    <td>{item.challan_date}</td>

                    <td>₹ {item.total_amount}</td>

                    <td>

                      <Link
                        to={`/challans/edit/${item.id}`}
                        className="btn btn-warning btn-sm me-2"
                      >
                        Edit
                      </Link>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteChallan(item.id)}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td colSpan="5" className="text-center">
                    No Challans Found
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

export default Challans;