import express from "express"
import { 
    getPost ,
    getPosts,
    createPost,
    updatePost,
    deletePost

} from "../controllers/postController.js"
import verifyJWT from "../middlewares/auth.js"
import authorizeRole from "../middlewares/role.js"

const router = express.Router();

router.get("/",getPosts);
router.get("/:id",getPost);
router.post("/create",verifyJWT,createPost);
// router.post("/update",verifyJWT,updatePost);
router.put("/:id",verifyJWT,updatePost);
router.delete("/:id",verifyJWT,deletePost);

export default router;



