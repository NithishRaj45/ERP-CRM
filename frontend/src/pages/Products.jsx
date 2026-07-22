import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import API from "../services/api";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data.products || []);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      await API.delete(`/products/${id}`);
      alert("Product Deleted Successfully");
      fetchProducts();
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
            <h2>Product Management</h2>

            <Link
              to="/products/add"
              className="btn btn-primary"
            >
              + Add Product
            </Link>
          </div>

          <table className="table table-bordered table-hover">

            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {products.length > 0 ? (

                products.map((product) => (

                  <tr key={product.id}>

                    <td>{product.id}</td>

                    <td>{product.product_name}</td>

                    <td>{product.category}</td>

                    <td>₹ {product.price}</td>

                    <td>{product.stock}</td>

                    <td>

                      <Link
                        to={`/products/edit/${product.id}`}
                        className="btn btn-warning btn-sm me-2"
                      >
                        Edit
                      </Link>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteProduct(product.id)}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td colSpan="6" className="text-center">
                    No Products Found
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

export default Products;