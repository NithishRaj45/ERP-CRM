import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";


function Login() {

    const navigate = useNavigate();


    const [form, setForm] = useState({
        email: "",
        password: ""
    });


    const [loading, setLoading] = useState(false);



    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };



    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);


        try {


            const response = await api.post(
                "/auth/login",
                form
            );



            // Save JWT token

            localStorage.setItem(
                "token",
                response.data.token
            );


            // Save user details

            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );



            // Go dashboard

            navigate("/dashboard");



        } catch(error) {


            const data = error.response?.data;



            // Email not found

            if(data?.register) {


                navigate("/register", {

                    state: {
                        email: form.email
                    }

                });


            } 
            else {


                alert(
                    data?.message ||
                    "Login failed"
                );


            }



        } finally {

            setLoading(false);

        }

    };




    return (

        <div className="container mt-5">


            <div className="row justify-content-center">


                <div className="col-md-5">


                    <div className="card shadow p-4">


                        <h3 className="text-center mb-4">
                            Login
                        </h3>



                        <form onSubmit={handleSubmit}>


                            <div className="mb-3">

                                <label>
                                    Email
                                </label>

                                <input
                                    type="email"
                                    className="form-control"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                />

                            </div>





                            <div className="mb-3">


                                <label>
                                    Password
                                </label>


                                <input
                                    type="password"
                                    className="form-control"
                                    name="password"
                                    value={form.password}
                                    onChange={handleChange}
                                    required
                                />


                            </div>





                            <button
                                type="submit"
                                className="btn btn-primary w-100"
                                disabled={loading}
                            >

                                {
                                    loading
                                    ?
                                    "Checking..."
                                    :
                                    "Login"
                                }


                            </button>



                        </form>



                    </div>


                </div>


            </div>


        </div>

    );

}


export default Login;