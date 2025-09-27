import { Router } from "express";
import { createNewUser, getUserData, updateUserData, deleteUser } from "../controllers/userController.mjs";
import authenticateToken from "../utils/middlewares/authenticate.mjs";

const router = Router();

router.get("/:id", authenticateToken, getUserData);

router.post("/", authenticateToken, createNewUser);

router.put("/", authenticateToken, updateUserData);

router.delete("/", authenticateToken, deleteUser);


export default router;