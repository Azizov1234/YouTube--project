import { Router } from "express";
import usersController from "../controller/users.controller.js";
import validation from "../middleware/validation.js";

const userRouter= Router()

userRouter.post("/api/register",validation.register,usersController.register)
        .post("/api/login",validation.login,usersController.login)
        .get("/api/all/users",usersController.getAllUsers)
export default userRouter