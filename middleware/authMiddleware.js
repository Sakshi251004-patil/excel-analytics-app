import jwt from 'jsonwebtoken';
import User from '../models/User.js'; // It's good practice to get user data

export const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Not authorized, no token provided' });
  }

  const token = authHeader.split(' ')[1];

  try {
    // Decode the token to get the user's ID
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find the user in the database and attach them to the request
    // This is better than just attaching the decoded ID
    req.user = await User.findById(decoded.id).select('-password');
    
    if (!req.user) {
        return res.status(401).json({ error: 'User not found' });
    }

    next();
  } catch (err) {
    return res.status(403).json({ error: 'Not authorized, invalid token' });
  }
};