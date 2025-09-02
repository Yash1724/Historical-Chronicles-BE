import express from 'express';
import { body } from 'express-validator';
import { 
  createBlog, 
  getBlogs, 
  getBlogBySlug, 
  getBlogById,
  updateBlog, 
  deleteBlog, 
  getFeaturedBlogs 
} from '../controllers/blogController';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

// Validation rules
const blogValidation = [
  body('title')
    .isLength({ min: 1, max: 200 })
    .withMessage('Title is required and must be less than 200 characters'),
  body('slug')
    .isLength({ min: 1 })
    .withMessage('Slug is required')
    .matches(/^[a-z0-9-]+$/)
    .withMessage('Slug can only contain lowercase letters, numbers, and hyphens'),
  body('content')
    .isLength({ min: 1 })
    .withMessage('Content is required'),
  body('excerpt')
    .isLength({ min: 1, max: 300 })
    .withMessage('Excerpt is required and must be less than 300 characters'),
  body('category')
    .isMongoId()
    .withMessage('Valid category ID is required'),
  body('status')
    .optional()
    .isIn(['draft', 'published'])
    .withMessage('Status must be either draft or published')
];

// Public routes
router.get('/', getBlogs);
router.get('/featured', getFeaturedBlogs);
router.get('/id/:id', getBlogById);
router.get('/:slug', getBlogBySlug);

// Protected routes
router.post('/', authenticateToken, blogValidation, createBlog);
router.put('/:id', authenticateToken, blogValidation, updateBlog);
router.delete('/:id', authenticateToken, deleteBlog);

export default router;
