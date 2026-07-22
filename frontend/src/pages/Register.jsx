import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../services/api";


function Register() {

    const location = useLocation();
    const navigate = useNavigate();


    const [form, setForm] = useState({

        name: "",
        email: location.state?.email || "",
        password: "",
        role: "user"

    });



    const handleChange = (e) => {

        setForm({

            ...form,
            [e.target.name]: e.target.value

        });

    };



    const handleSubmit = async (e) => {

        e.preventDefault();


        try {


            await api.post(
                "/auth/register",
                form
            );


            alert(
                "Registration successful. Please login."
            );


            navigate("/");



        } catch(error) {


            alert(

                error.response?.data?.message ||
                "Registration failed"

            );


        }


    };



    return (

        <div className="container mt-5">


            <div className="row justify-content-center">


                <div className="col-md-5">


                    <div className="card shadow p-4">


                        <h3 className="text-center mb-4">
                            Register
                        </h3>



                        <form onSubmit={handleSubmit}>


                            <input
                                className="form-control mb-3"
                                type="text"
                                name="name"
                                placeholder="Name"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />



                            <input
                                className="form-control mb-3"
                                type="email"
                                name="email"
                                placeholder="Email"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />



                            <input
                                className="form-control mb-3"
                                type="password"
                                name="password"
                                placeholder="Password"
                                value={form.password}
                                onChange={handleChange}
                                required
                            />



                            <button
                                className="btn btn-primary w-100"
                                type="submit"
                            >

                                Register

                            </button>



                        </form>


                    </div>


                </div>


            </div>


        </div>

    );

}


export default Register;