import { Router } from "express";
import { createNewTransaction, deleteTransaction, getAllUserTransactions, updateTransaction } from "../controllers/transactionController.mjs";
import { getBalance, getCategorySum, getMonthSum, getSum } from "../controllers/transactionSumController.mjs";
import authenticateToken from "../utils/middlewares/authenticate.mjs";

const router = Router();

// dealing with transactions
router.get("/:id", authenticateToken, getAllUserTransactions);
router.post("/", authenticateToken, createNewTransaction);
router.delete("/:id", authenticateToken, deleteTransaction);
router.put("/", authenticateToken, updateTransaction);

// dealing with the balance of the transactions for the current month
// balance
router.get("/balance/:id", getBalance);
router.get("/sum/:id", getSum);
router.get("/sum/:id/:category", getCategorySum);
router.get("/monthSum/:id/:month", getMonthSum);




export default router;