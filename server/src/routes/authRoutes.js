
import express from "express";
import { body } from "express-validator";
import { register, login } from "../controllers/authController.js";
import validateRequest from "../middleware/validateRequest.js";
import authenticate from "../middleware/authMiddleware.js";
import {
  refreshToken,
  logout,
} from "../controllers/authController.js";

const router = express.Router();

router.post(
  "/register",
  [
    body("name")
      .trim()
      .isLength({ min: 2, max: 50 })
      .withMessage("Name must be between 2 and 50 characters"),

    body("email")
      .trim()
      .isEmail()
      .withMessage("Please provide a valid email"),

    body("password")
      .isLength({ min: 8 })
      .withMessage("Password must contain at least 8 characters"),
  ],
  validateRequest,
  register
);

router.post(
  "/login",
  [
    body("email")
      .trim()
      .isEmail()
      .withMessage("Please provide a valid email"),

    body("password")
      .notEmpty()
      .withMessage("Password is required"),
  ],
  validateRequest,
  login
);

router.post("/refresh", refreshToken);
router.post("/logout", refreshToken ? logout : logout);

router.get("/me", authenticate, (req, res) => {
  res.status(200).json({
    success: true,
    message: "User profile fetched successfully",
    data: {
      user: req.user,
    },
  });
});

export default router;
