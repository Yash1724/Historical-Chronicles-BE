import express from "express";
import { body } from "express-validator";
import { register, login, getProfile } from "../controllers/authController";
import { authenticateToken } from "../middleware/auth";

const router = express.Router();

// Validation rules
const registerValidation = [
  body("username")
    .isLength({ min: 3, max: 30 })
    .withMessage("Username must be between 3 and 30 characters")
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage("Username can only contain letters, numbers, and underscores"),
  body("name")
    .isLength({ min: 1, max: 100 })
    .withMessage("Name must be between 1 and 100 characters")
    .trim(),
  body("email")
    .isEmail()
    .withMessage("Please provide a valid email")
    .normalizeEmail(),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),
  body("role")
    .optional()
    .isIn(["admin", "editor", "user"])
    .withMessage("Role must be admin, editor, or user"),
  body("profileImage")
    .optional()
    .isString(),
  body("bio")
    .optional()
    .isLength({ max: 500 })
    .withMessage("Bio must be less than 500 characters"),
  body("phone")
    .optional()
    .isLength({ max: 20 })
    .withMessage("Phone must be less than 20 characters"),
  body("location")
    .optional()
    .isLength({ max: 100 })
    .withMessage("Location must be less than 100 characters"),
  body("website")
    .optional()
    .isURL()
    .withMessage("Website must be a valid URL"),
  body("contactNumber")
    .optional()
    .isLength({ max: 20 })
    .withMessage("Contact number must be less than 20 characters"),
  body("birthdate")
    .optional()
    .isISO8601()
    .withMessage("Birthdate must be a valid date"),
  body("address")
    .optional()
    .isLength({ max: 300 })
    .withMessage("Address must be less than 300 characters"),
];

const loginValidation = [
  body("email")
    .isEmail()
    .withMessage("Please provide a valid email")
    .normalizeEmail(),
  body("password").notEmpty().withMessage("Password is required"),
];

// Routes
router.post("/register", registerValidation, register);
router.post("/login", loginValidation, login);
router.get("/profile", authenticateToken, getProfile);

export default router;
