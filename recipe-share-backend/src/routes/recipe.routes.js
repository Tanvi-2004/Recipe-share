import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import { createRecipe, getAllRecipes, getRecipeById, updateRecipe, deleteRecipe, addComment, rateRecipe } from '../controllers/recipe.controller.js';


const router = Router();


// Public
router.get('/', getAllRecipes);
router.get('/:id', getRecipeById);


// Authenticated
router.post('/', authRequired, upload.single('image'), createRecipe);
router.put('/:id', authRequired, upload.single('image'), updateRecipe);
router.delete('/:id', authRequired, deleteRecipe);


router.post('/:id/comments', authRequired, addComment);
router.post('/:id/rating', authRequired, rateRecipe);


export default router;