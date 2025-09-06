const jwt = require('jsonwebtoken');
const { findUserById } = require('../models/userModel');

const JWT_SECRET = process.env.JWT_SECRET || 'mysecret';

// General authentication middleware
const authMiddleware = (req, res, next) => {
    // Get token from Authorization header
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer <token>

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Access denied. No token provided.'
        });
    }

    try {
        // Verify token
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded; // attach decoded user info to request
        next(); // proceed to next middleware or route
    } catch (err) {
        res.status(403).json({
            success: false,
            message: 'Invalid or expired token'
        });
    }
};

// Super Admin authentication middleware
const authenticateSuperAdmin = async (req, res, next) => {
    // Get token from Authorization header
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Access denied. No token provided.'
        });
    }

    try {
        // Verify token
        const decoded = jwt.verify(token, JWT_SECRET);
        
        // Get user from database
        const user = await findUserById(decoded.id);
        
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Check if user is a super admin
        if (user.role !== 'super_admin' && user.role !== 'owner') {
            return res.status(403).json({
                success: false,
                message: 'Access denied. Super admin privileges required.'
            });
        }

        // Attach user info to request
        req.user = user;
        next();
    } catch (err) {
        res.status(403).json({
            success: false,
            message: 'Invalid or expired token'
        });
    }
};

// Super Admin authorization middleware (for critical operations)
const authorizeSuperAdmin = async (req, res, next) => {
    try {
        // Check if user has the highest level of privileges
        if (req.user.role !== 'owner') {
            return res.status(403).json({
                success: false,
                message: 'Access denied. Owner privileges required for this operation.'
            });
        }
        next();
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

module.exports = {
    authMiddleware,
    authenticateSuperAdmin,
    authorizeSuperAdmin
};
