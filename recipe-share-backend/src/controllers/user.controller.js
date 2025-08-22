import User from '../models/User.js';
import Recipe from '../models/Recipe.js';
import asyncHandler from '../utils/asyncHandler.js';
import { HttpError } from '../utils/httpErrors.js';


// POST /api/users/me/favorites/:recipeId (toggle)
export const toggleFavorite = asyncHandler(async (req, res) => {
const userId = req.user.id;
const recipeId = req.params.recipeId;
const recipe = await Recipe.findById(recipeId).select('_id');
if (!recipe) throw new HttpError(404, 'Recipe not found');
const user = await User.findById(userId);
const idx = user.favorites.findIndex(id => id.toString() === recipeId);
if (idx >= 0) user.favorites.splice(idx, 1); else user.favorites.push(recipeId);
await user.save();
res.json({ favorites: user.favorites });
});


// GET /api/users/me/favorites
export const getMyFavorites = asyncHandler(async (req, res) => {
const user = await User.findById(req.user.id).populate({ path: 'favorites', select: 'title imageUrl avgRating ratingsCount category' });
res.json(user.favorites || []);
});


// GET /api/users/me
export const getMe = asyncHandler(async (req, res) => {
const user = await User.findById(req.user.id).select('name email');
res.json(user);
});