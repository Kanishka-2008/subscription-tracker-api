import express from "express";

import {
  signUp,
  signIn,
} from "../controllers/auth.controller.js";

import { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/sign-up", signUp);

router.post("/sign-in", signIn);

router.post("/sign-out", (req, res) => {
  res.send({
    title: "Sign Out",
  });
});

router.get("/profile", protectRoute, (req, res) => {
  res.status(200).json({
    message: "Protected profile route",
    user: req.user,
  });
});

export default router;