import express from "express";
import { updateScore, getLeaderboard } from "../controllers/scoreController.js";

const scoreRouter = express.Router();

scoreRouter.post("/update", updateScore); // POST - update user score
scoreRouter.get("/leaderboard", getLeaderboard); // GET - leaderboard

export default scoreRouter;
