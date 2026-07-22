import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
      className="bg-dark text-white p-3"
      style={{ width: "220px", minHeight: "100vh" }}
    >
      <h4>Menu</h4>
      <hr />

      <Link to="/dashboard" className="text-white d-block mb-3">
        Dashboard
      </Link>

      <Link to="/customers" className="text-white d-block mb-3">
        Customers
      </Link>

      <Link to="/products" className="text-white d-block mb-3">
        Products
      </Link>

      <Link to="/employees" className="text-white d-block mb-3">
        Employees
      </Link>

      <Link to="/challans" className="text-white d-block mb-3">
        Challans
      </Link>

      <button
        className="btn btn-danger mt-4"
        onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/";
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default Sidebar;