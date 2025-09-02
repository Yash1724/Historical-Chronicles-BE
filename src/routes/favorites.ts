import express from 'express';
import { body } from 'express-validator';
import { 
  addToFavorites, 
  removeFromFavorites, 
  getUserFavorites, 
  checkFavoriteStatus,
  getFavoriteStats
} from '../controllers/favoriteController';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

// Validation rules
const favoriteValidation = [
  body('blogId')
    .isMongoId()
    .withMessage('Valid blog ID is required')
];

// All routes require authentication
router.use(authenticateToken);

// Routes
router.post('/', favoriteValidation, addToFavorites);
router.delete('/:blogId', removeFromFavorites);
router.get('/', getUserFavorites);
router.get('/stats', getFavoriteStats);
router.get('/check/:blogId', checkFavoriteStatus);

export default router;
