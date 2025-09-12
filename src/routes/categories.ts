import express from 'express';
import { body } from 'express-validator';
import { 
  createCategory, 
  getCategories, 
  getCategoryBySlug, 
  updateCategory, 
  deleteCategory 
} from '../controllers/categoryController';
import { authenticateToken, requireAdmin, requireAdminOrEditor } from '../middleware/auth';

const router = express.Router();

// Validation rules
const categoryValidation = [
  body('name')
    .isLength({ min: 1, max: 100 })
    .withMessage('Name is required and must be less than 100 characters'),
  body('slug')
    .isLength({ min: 1 })
    .withMessage('Slug is required')
    .matches(/^[a-z0-9-]+$/)
    .withMessage('Slug can only contain lowercase letters, numbers, and hyphens'),
  body('description')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Description must be less than 500 characters')
];

// Public routes
router.get('/', getCategories);
router.get('/:slug', getCategoryBySlug);

// Protected routes (admin only)
router.post('/', authenticateToken, requireAdminOrEditor, categoryValidation, createCategory);
router.put('/:id', authenticateToken, requireAdminOrEditor, categoryValidation, updateCategory);
router.delete('/:id', authenticateToken, requireAdmin, deleteCategory);

export default router;
