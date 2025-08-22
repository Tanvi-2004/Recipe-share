import Recipe from '../models/Recipe.js';
import { HttpError } from '../utils/httpErrors.js';
import asyncHandler from '../utils/asyncHandler.js';


// POST /api/recipes (with multipart/form-data: fields + image)
export const createRecipe = asyncHandler(async (req, res) => {
const { title, description = '', ingredients, instructions, category = 'Other' } = req.body;
if (!title) throw new HttpError(400, 'Title required');
if (!req.file) throw new HttpError(400, 'Image is required');


const ingredientsArr = Array.isArray(ingredients) ? ingredients : JSON.parse(ingredients || '[]');
const instructionsArr = Array.isArray(instructions) ? instructions : JSON.parse(instructions || '[]');
if (!ingredientsArr.length || !instructionsArr.length) throw new HttpError(400, 'Ingredients and instructions required');


const imageUrl = `/uploads/${req.file.filename}`;


const recipe = await Recipe.create({
author: req.user.id,
title,
description,
ingredients: ingredientsArr,
instructions: instructionsArr,
category,
imageUrl,
});
res.status(201).json(recipe);
});
// GET /api/recipes?search=&category=&sort=rating|new&limit=&page=
export const getAllRecipes = asyncHandler(async (req, res) => {
const { search = '', category, sort = 'new', page = 1, limit = 12 } = req.query;
const q = {};
if (search) q.title = { $regex: search, $options: 'i' };
if (category) q.category = category;


let cursor = Recipe.find(q).select('title imageUrl avgRating ratingsCount category createdAt author');
if (sort === 'rating') cursor = cursor.sort({ avgRating: -1, ratingsCount: -1 });
else cursor = cursor.sort({ createdAt: -1 });


const p = Math.max(parseInt(page), 1);
const l = Math.min(Math.max(parseInt(limit), 1), 50);
const [items, total] = await Promise.all([
cursor.skip((p - 1) * l).limit(l).lean(),
Recipe.countDocuments(q),
]);
res.json({ items, total, page: p, pages: Math.ceil(total / l) });
});


// GET /api/recipes/:id
export const getRecipeById = asyncHandler(async (req, res) => {
const recipe = await Recipe.findById(req.params.id)
.populate('author', 'name')
.populate('comments.user', 'name')
.lean();
if (!recipe) throw new HttpError(404, 'Recipe not found');
res.json(recipe);
});


// PUT /api/recipes/:id
export const updateRecipe = asyncHandler(async (req, res) => {
const { title, description, ingredients, instructions, category } = req.body;
const updates = {};
if (title) updates.title = title;
if (description !== undefined) updates.description = description;
if (category) updates.category = category;
if (ingredients) updates.ingredients = Array.isArray(ingredients) ? ingredients : JSON.parse(ingredients);
if (instructions) updates.instructions = Array.isArray(instructions) ? instructions : JSON.parse(instructions);
if (req.file) updates.imageUrl = `/uploads/${req.file.filename}`;
const recipe = await Recipe.findOneAndUpdate(
{ _id: req.params.id, author: req.user.id },
{ $set: updates },
{ new: true }
);
if (!recipe) throw new HttpError(404, 'Recipe not found or not owned by user');
res.json(recipe);
});


// DELETE /api/recipes/:id
export const deleteRecipe = asyncHandler(async (req, res) => {
const deleted = await Recipe.findOneAndDelete({ _id: req.params.id, author: req.user.id });
if (!deleted) throw new HttpError(404, 'Recipe not found or not owned by user');
res.json({ message: 'Recipe deleted' });
});


// POST /api/recipes/:id/comments
export const addComment = asyncHandler(async (req, res) => {
const { text } = req.body;
if (!text) throw new HttpError(400, 'Text required');
const recipe = await Recipe.findById(req.params.id);
if (!recipe) throw new HttpError(404, 'Recipe not found');
recipe.comments.push({ user: req.user.id, text });
await recipe.save();
const populated = await Recipe.findById(recipe._id).populate('comments.user', 'name');
res.status(201).json(populated.comments[populated.comments.length - 1]);
});


// POST /api/recipes/:id/rating { value: 1-5 }
export const rateRecipe = asyncHandler(async (req, res) => {
const { value } = req.body;
const v = Number(value);
if (!(v >= 1 && v <= 5)) throw new HttpError(400, 'Rating must be 1-5');
const recipe = await Recipe.findById(req.params.id);
if (!recipe) throw new HttpError(404, 'Recipe not found');
const existing = recipe.ratings.find(r => r.user.toString() === req.user.id);
if (existing) existing.value = v; else recipe.ratings.push({ user: req.user.id, value: v });
recipe.recomputeRating();
await recipe.save();
res.json({ avgRating: recipe.avgRating, ratingsCount: recipe.ratingsCount });
});