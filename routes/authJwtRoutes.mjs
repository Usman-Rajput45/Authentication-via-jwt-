import express, { Router } from "express";
import { signUp, login, profile } from "../controller/jwtAuthController.mjs";
import { authHeader } from "../middleware/authMiddleware.mjs";

const router = Router();

router.post("/signup", signUp)
router.post("/login", login)
router.get("/profile", authHeader, profile )


export default router;