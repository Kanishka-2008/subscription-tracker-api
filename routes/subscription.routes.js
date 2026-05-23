import express from "express";

import { protectRoute } from "../middleware/auth.middleware.js";

import {
  createSubscription,
  getSubscriptions,
  updateSubscription,
  deleteSubscription,
  getSubscriptionById,
} from "../controllers/subscription.controller.js";

const router = express.Router();

router.post(
  "/",
  protectRoute,
  createSubscription
);

router.get(
  "/",
  protectRoute,
  getSubscriptions
);

router.get(
  "/:id",
  protectRoute,
  getSubscriptionById
);

router.put(
  "/:id",
  protectRoute,
  updateSubscription
);

router.delete(
  "/:id",
  protectRoute,
  deleteSubscription
);
export default router;