import { Router } from "express";
import { createNewFutureTransaction, deleteFutureTransaction, getAllUserFutureTransactions, updateDoneFutureTransaction, updateFutureTransaction } from "../controllers/futureTransactionController.mjs";
import authenticateToken from "../utils/middlewares/authenticate.mjs";


const router = Router();

router.get("/:id", authenticateToken, getAllUserFutureTransactions);
router.post("/", authenticateToken, createNewFutureTransaction);
router.delete("/:id", authenticateToken, deleteFutureTransaction);
router.put("/", authenticateToken, updateFutureTransaction);
router.patch("/", authenticateToken, updateDoneFutureTransaction);



export default router;