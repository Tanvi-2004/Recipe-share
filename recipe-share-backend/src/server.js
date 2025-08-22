import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.routes.js';
import recipeRoutes from './routes/recipe.routes.js';
import userRoutes from './routes/user.routes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';


dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;


// DB
await connectDB();


// Middlewares
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL?.split(',') || '*', credentials: true }));
app.use(morgan('dev'));
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));


// Static for uploaded images
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use('/uploads', express.static(path.join(__dirname, '../public/uploads')));

app.get('/favicon.ico', (req, res) => res.sendStatus(204));

// Routes
app.get('/', (req, res) => {
  res.send('RecipeShare API is running');
});

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes);
app.use('/api/recipes', recipeRoutes);
app.use('/api/users', userRoutes);
import Recipe from './models/Recipe.js'; // your Mongoose model

app.get('/api/recipes', async (req, res) => {
  try {
    const recipes = await Recipe.find(); // fetch all recipes from MongoDB
    res.json(recipes); // send them back as JSON
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch recipes' });
  }
});

// Error handlers
app.use(notFound);
app.use(errorHandler);


app.listen(PORT, () => console.log(`RecipeShare API running on http://localhost:${PORT}`));