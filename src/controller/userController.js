import userSchema from "../models/userSchema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import dotenv from "dotenv/config"

export const register = async (req, res) => {
    try {
        const { userName, email, password } = req.body;

        const existing = await userSchema.findOne({ email:email })

        if (existing) {
            return res.status(401).json({
                sucess: false,
                message: "user already exist"
            })
        }

        const hashpassword = await bcrypt.hash(password, 10);

        const user = await userSchema.create({
            userName, email, password: hashpassword

        })
        //    const token = jwt.sign({ id: user._id }, process.env.secretkey,
        //       { expiresIn: "5m" }
        //    )


        return res.status(200).json({
            success: true,
            message: "User registered Successfully",
            data: user
        })


    }


    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })

    }


}

export const login = async (req, res) => {

    try {
        const { email, password } = req.body;
        const user = await userSchema.findOne({ email });
        if (!user) {
            return res.status(401).json({

                success: false,
                message: "Unauthorized Access",
            })
        }
        else {
            const passwordcheck = await bcrypt.compare(password, user.password)
            if (!passwordcheck) {
                return res.status(401).json({
                    success: false,
                    message: "Incorrect password",
                });
            }
            else {
                if (passwordcheck) {
                    const accessToken = jwt.sign({ id: user._id }, process.env.secretKey, { expiresIn: '10d' })
                    const refreshToken = jwt.sign({ id: user._id }, process.env.secretKey, { expiresIn: '30d' })

                    user.isLoggedIn = true;
                    await user.save();
                    return res.status(200).json({
                        success: true,
                        message: "User Logged in Successfully",
                        accessToken: accessToken,
                        refreshToken: refreshToken,
                        data: user,
                    });

                }

            }

        }

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}


export const logout = async (req, res) => {
    try {
        const exist = await userSchema.findOne({ userid});

        if (exist) {
            await userSchema.findOneAndDelete({ userid }, { isLoggedIn: false });

            return res.status(200).json({
                success: true,
                message: " successfully logout",
            });
        }
        else {
            return res.status(404).json({
                success: false,
                message: "User had no session",
            });
        }



    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}





