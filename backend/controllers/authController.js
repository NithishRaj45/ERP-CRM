const pool = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


// =========================
// Register User
// =========================

const registerUser = async (req, res) => {
    try {

        const { name, email, password, role } = req.body;


        // Check existing email
        const existingUser = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );


        if (existingUser.rows.length > 0) {

            return res.status(400).json({
                success: false,
                message: "Email already exists."
            });

        }


        // Encrypt password
        const hashedPassword = await bcrypt.hash(
            password,
            10
        );


        // Insert user
        const newUser = await pool.query(
            `INSERT INTO users 
            (name, email, password, role)
            VALUES ($1, $2, $3, $4)
            RETURNING id, name, email, role`,
            [
                name,
                email,
                hashedPassword,
                role || "user"
            ]
        );


        return res.status(201).json({

            success:true,

            message:"User registered successfully.",

            user:newUser.rows[0]

        });


    } catch(error) {


        console.error(
            "Register Error:",
            error
        );


        return res.status(500).json({

            success:false,

            message:"Internal Server Error"

        });

    }
};




// =========================
// Login User
// =========================

const loginUser = async (req, res) => {

    try {


        const {
            email,
            password
        } = req.body;



        // Find user by email
        const existingUser = await pool.query(

            "SELECT * FROM users WHERE email = $1",

            [email]

        );



        // Email does not exist
        if(existingUser.rows.length === 0) {


            return res.status(404).json({

                success:false,

                register:true,

                message:
                "Email not registered. Please create an account."

            });


        }




        const user = existingUser.rows[0];



        // Check password

        const isPasswordValid =
        await bcrypt.compare(

            password,

            user.password

        );




        if(!isPasswordValid) {


            return res.status(401).json({

                success:false,

                message:"Invalid password."

            });


        }





        // Create JWT token

        const token = jwt.sign(

            {

                id:user.id,

                email:user.email,

                role:user.role

            },

            process.env.JWT_SECRET,

            {

                expiresIn:"1d"

            }

        );





        return res.status(200).json({

            success:true,

            message:"Login successful.",

            token,


            user:{

                id:user.id,

                name:user.name,

                email:user.email,

                role:user.role

            }

        });



    } catch(error) {



        console.error(

            "Login Error:",

            error

        );



        return res.status(500).json({

            success:false,

            message:"Internal Server Error"

        });


    }

};





// =========================
// Export Functions
// =========================

module.exports = {

    registerUser,

    loginUser

};