const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const User = require("../models/User");

const router = express.Router();


// =====================================
// SIGNUP
// =====================================

router.post("/signup", async (req, res) => {

    try {

        const { name, email, password } = req.body;


        const existingUser = await User.findOne({ email });


        if (existingUser) {

            return res.status(400).json({

                message: "Email already exists"

            });

        }


        const hashedPassword = await bcrypt.hash(password, 10);


        const user = new User({

            name,

            email,

            password: hashedPassword

        });


        await user.save();


        res.json({

            message: "User Registered Successfully"

        });


    } catch (error) {


        console.log(error);


        res.status(500).json({

            message: "Server Error"

        });


    }

});



// =====================================
// LOGIN
// =====================================

router.post("/login", async (req, res) => {

    try {


        const { email, password } = req.body;


        const user = await User.findOne({ email });



        if (!user) {

            return res.status(400).json({

                message: "Invalid Email or Password"

            });

        }



        const isMatch = await bcrypt.compare(

            password,

            user.password

        );



        if (!isMatch) {

            return res.status(400).json({

                message: "Invalid Email or Password"

            });

        }



        const token = jwt.sign(

            {

                id: user._id

            },

            process.env.JWT_SECRET,

            {

                expiresIn: "7d"

            }

        );



        res.json({

            message: "Login Successful",

            token

        });



    } catch (error) {


        console.log(error);


        res.status(500).json({

            message: "Server Error"

        });


    }

});



// =====================================
// GET ALL USERS (ADMIN)
// =====================================

router.get("/users", async (req, res) => {


    try {


        const users = await User.find()

        .select("-password");



        res.json(users);



    } catch (error) {


        console.log(error);


        res.status(500).json({

            message: "Server Error"

        });


    }


});



module.exports = router;