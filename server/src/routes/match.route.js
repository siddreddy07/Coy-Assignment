import express from "express";
import { getMatches } from "../controllers/match.controller.js";

const router = express.Router();

router.get("/", getMatches);

export default router;
