import { Router } from "express";
import { createUserController } from "../controllers/user.controller.js";

const router = Router();

// ✅ FINAL FIX
router.post("/", createUserController);

export default router;