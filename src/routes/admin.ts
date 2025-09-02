import express from "express";
import { body } from "express-validator";
import { 
  getPendingUsers, 
  getAllUsers, 
  approveUser, 
  rejectUser, 
  deactivateUser, 
  reactivateUser,
  selfDeactivate 
} from "../controllers/adminController";
import { authenticateToken, requireRole } from "../middleware/auth";

const router = express.Router();

// Validation rules
const rejectUserValidation = [
  body("reason")
    .optional()
    .isLength({ max: 500 })
    .withMessage("Rejection reason must be less than 500 characters"),
];

// Admin routes - require admin role
router.get("/users/pending", authenticateToken, requireRole(['admin']), getPendingUsers);
router.get("/users", authenticateToken, requireRole(['admin']), getAllUsers);
router.put("/users/:userId/approve", authenticateToken, requireRole(['admin']), approveUser);
router.put("/users/:userId/reject", authenticateToken, requireRole(['admin']), rejectUserValidation, rejectUser);
router.put("/users/:userId/deactivate", authenticateToken, requireRole(['admin']), deactivateUser);
router.put("/users/:userId/reactivate", authenticateToken, requireRole(['admin']), reactivateUser);

// User self-deactivation route
router.put("/account/deactivate", authenticateToken, selfDeactivate);

export default router;
