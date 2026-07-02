import express from "express"
import {
    signup,
    login,
    refresh,
    logout,
    changePassword
} from "../controllers/authController.js"
import asyncHandler from "../middlewares/asyncHandler.js"
import verifyJWT from "../middlewares/auth.js"

const router = express.Router();

router.post("/signup",signup);
router.post("/login",login);
router.post("/refresh",verifyJWT,refresh);
router.post("/logout",verifyJWT,logout);
router.post("/changePassword",verifyJWT,changePassword);

export default router;
