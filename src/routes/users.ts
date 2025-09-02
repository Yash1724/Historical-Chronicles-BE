import express from 'express';
import { body } from 'express-validator';
import { 
  createUser, 
  getUsers, 
  getUserById, 
  updateUser, 
  deleteUser 
} from '../controllers/userController';
import { authenticateToken, requireAdmin } from '../middleware/auth';

const router = express.Router();

// Validation rules
const userValidation = [
  body('username')
    .isLength({ min: 3, max: 30 })
    .withMessage('Username must be between 3 and 30 characters')
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage('Username can only contain letters, numbers, and underscores'),
  body('email')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
  body('role')
    .optional()
    .isIn(['admin', 'editor', 'user'])
    .withMessage('Role must be admin, editor, or user')
];

const userUpdateValidation = [
  body('username')
    .optional()
    .isLength({ min: 3, max: 30 })
    .withMessage('Username must be between 3 and 30 characters')
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage('Username can only contain letters, numbers, and underscores'),
  body('email')
    .optional()
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('role')
    .optional()
    .isIn(['admin', 'editor', 'user'])
    .withMessage('Role must be admin, editor, or user')
];

// All routes require admin access
router.use(authenticateToken);
router.use(requireAdmin);

// Routes
router.post('/', userValidation, createUser);
router.get('/', getUsers);
router.get('/:id', getUserById);
router.put('/:id', userUpdateValidation, updateUser);
router.delete('/:id', deleteUser);

export default router;
