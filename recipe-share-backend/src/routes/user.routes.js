import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { toggleFavorite, getMyFavorites, getMe } from '../controllers/user.controller.js';


const router = Router();
router.get('/me', authRequired, getMe);
router.get('/me/favorites', authRequired, getMyFavorites);
router.post('/me/favorites/:recipeId', authRequired, toggleFavorite);
export default router;