import mongoose from 'mongoose';


const ratingSchema = new mongoose.Schema({
user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
value: { type: Number, min: 1, max: 5, required: true },
}, { _id: false, timestamps: true });


const commentSchema = new mongoose.Schema({
user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
text: { type: String, required: true },
}, { timestamps: true });


const recipeSchema = new mongoose.Schema({
author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
title: { type: String, required: true },
description: { type: String, default: '' },
ingredients: [{ type: String, required: true }],
instructions: [{ type: String, required: true }],
category: { type: String, enum: ['Breakfast','Lunch','Dinner','Dessert','Snack','Vegan','Vegetarian','Gluten-Free','Other'], default: 'Other' },
imageUrl: { type: String, required: true },
ratings: [ratingSchema],
avgRating: { type: Number, default: 0 },
ratingsCount: { type: Number, default: 0 },
comments: [commentSchema],
}, { timestamps: true });


recipeSchema.methods.recomputeRating = function () {
if (!this.ratings || this.ratings.length === 0) {
this.avgRating = 0;
this.ratingsCount = 0;
} else {
const sum = this.ratings.reduce((a, r) => a + r.value, 0);
this.ratingsCount = this.ratings.length;
this.avgRating = Math.round((sum / this.ratings.length) * 10) / 10; // 1 decimal
}
};


export default mongoose.model('Recipe', recipeSchema);