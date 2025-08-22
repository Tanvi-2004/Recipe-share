import jwt from 'jsonwebtoken';


export const authRequired = (req, res, next) => {
const header = req.headers.authorization || '';
const token = header.startsWith('Bearer ') ? header.slice(7) : null;
if (!token) return res.status(401).json({ message: 'No token provided' });
try {
const decoded = jwt.verify(token, process.env.JWT_SECRET);
req.user = { id: decoded.id, email: decoded.email };
next();
} catch (err) {
return res.status(401).json({ message: 'Invalid or expired token' });
}
};


export const ownedByUser = (getOwnerIdFn) => async (req, res, next) => {
try {
const ownerId = await getOwnerIdFn(req);
if (ownerId?.toString() !== req.user?.id) {
return res.status(403).json({ message: 'Forbidden: not the owner' });
}
next();
} catch (e) {
next(e);
}
};