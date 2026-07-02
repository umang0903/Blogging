import express from "express"
import { getMe,listUsers } from "../controllers/userController.js"
import verifyJWT from "../middlewares/auth.js"
import authorizeRole from "../middlewares/role.js"

const router = express.Router();

router.get("/me",verifyJWT,getMe);
router.get("/allusers",verifyJWT , authorizeRole("admin"),listUsers);

export default router

