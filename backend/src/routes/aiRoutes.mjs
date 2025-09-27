import { Router } from "express";
import { generateAiRecommendation, getAiRecommendation } from "../controllers/aiController.mjs";
import authenticateToken from "../utils/middlewares/authenticate.mjs";


const router = Router();

router.get("/:id", authenticateToken, getAiRecommendation);
router.post("/", authenticateToken, generateAiRecommendation);


export default router;