import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { HttpError } from '../utils/httpErrors.js';
import asyncHandler from '../utils/asyncHandler.js';


const signToken = (user) => {
return jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '7d' });
};


export const register = asyncHandler(async (req, res) => {
const { name, email, password } = req.body;
if (!name || !email || !password) throw new HttpError(400, 'Name, email, password required');
const exists = await User.findOne({ email });
if (exists) throw new HttpError(409, 'Email already registered');
const passwordHash = await User.hashPassword(password);
const user = await User.create({ name, email, passwordHash });
const token = signToken(user);
res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email } });
});


export const login = asyncHandler(async (req, res) => {
const { email, password } = req.body;
const user = await User.findOne({ email });
if (!user) throw new HttpError(401, 'Invalid credentials');
const ok = await user.comparePassword(password);
if (!ok) throw new HttpError(401, 'Invalid credentials');
const token = signToken(user);
res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
});