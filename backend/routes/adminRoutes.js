// import express from 'express';
// import { protect, adminOnly } from '../middleware/auth.js';
// import { getAllCrimes, verifyCrime } from '../controllers/adminController.js';
// const router = express.Router();

// router.get('/crimes', protect, adminOnly, getAllCrimes);
// router.post('/verify/:id', protect, adminOnly, verifyCrime);

// export default router;
import express from "express";
import { protect } from "../middleware/auth.js";
import { isAdmin } from "../middleware/adminMiddleware.js";
import {
  getUsers,
  deleteUser,
  getCrimes,
  verifyCrime,
  getMissing,
  markFound,
  getFeedbacks
} from "../controllers/adminController.js";

const router = express.Router();

router.get("/users", protect, isAdmin, getUsers);
router.delete("/user/:id", protect, isAdmin, deleteUser);
router.get("/crimes", protect, isAdmin, getCrimes);
router.put("/crime/:id", protect, isAdmin, verifyCrime);
router.get("/missing", protect, isAdmin, getMissing);
router.put("/missing/:id", protect, isAdmin, markFound);
router.get("/feedbacks", protect, isAdmin, getFeedbacks);

export default router;
