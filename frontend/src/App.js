import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import Products from "./pages/Products";
import Employees from "./pages/Employees";
import Challans from "./pages/Challans";

import AddCustomer from "./pages/AddCustomer";
import EditCustomer from "./pages/EditCustomer";

import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";

import AddEmployee from "./pages/AddEmployee";
import EditEmployee from "./pages/EditEmployee";

import AddChallan from "./pages/AddChallan";
import EditChallan from "./pages/EditChallan";


function App() {

  return (

    <BrowserRouter>

      <Routes>


        {/* Login */}
        <Route 
          path="/" 
          element={<Login />} 
        />


        {/* Register */}
        <Route 
          path="/register" 
          element={<Register />} 
        />



        {/* Dashboard */}
        <Route 
          path="/dashboard" 
          element={<Dashboard />} 
        />



        {/* Customers */}
        <Route 
          path="/customers" 
          element={<Customers />} 
        />

        <Route 
          path="/customers/add" 
          element={<AddCustomer />} 
        />

        <Route 
          path="/customers/edit/:id" 
          element={<EditCustomer />} 
        />



        {/* Products */}
        <Route 
          path="/products" 
          element={<Products />} 
        />

        <Route 
          path="/products/add" 
          element={<AddProduct />} 
        />

        <Route 
          path="/products/edit/:id" 
          element={<EditProduct />} 
        />



        {/* Employees */}
        <Route 
          path="/employees" 
          element={<Employees />} 
        />

        <Route 
          path="/employees/add" 
          element={<AddEmployee />} 
        />

        <Route 
          path="/employees/edit/:id" 
          element={<EditEmployee />} 
        />



        {/* Challans */}
        <Route 
          path="/challans" 
          element={<Challans />} 
        />

        <Route 
          path="/challans/add" 
          element={<AddChallan />} 
        />

        <Route 
          path="/challans/edit/:id" 
          element={<EditChallan />} 
        />


      </Routes>

    </BrowserRouter>

  );

}


export default App;