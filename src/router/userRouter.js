import express from "express"
import { login, logout, register } from "../controller/userController.js";
import { hastoken } from "../middleware/hastoken.js";

const userRoute = express.Router();

userRoute.post('/register', register)
userRoute.post('/login', login)
userRoute.delete('/logout',hastoken,logout)

export default userRoute;
