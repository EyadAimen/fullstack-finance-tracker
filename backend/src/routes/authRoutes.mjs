import { Router } from "express";
import { signup, login, autologin, logout, deleteAccount } from "../controllers/authController.mjs";
import { resendCode, verifyUser } from "../controllers/emailVerificationController.mjs";



const router = Router();

router.get("/", autologin);
router.post("/", signup);
router.put("/", login);
router.get("/logout", logout);
router.delete("/:id", deleteAccount);

// email verification
router.patch("/emailVerification", verifyUser);
router.patch("/resendCode", resendCode);

export default router;