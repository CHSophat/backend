const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { createUser, findUserByEmail,  findUserById,  updateUserById,  patchUserById, deleteUserById } = require('../models/userModel');
const pool = require('../db');

// Ensure JWT_SECRET is properly set
if (!process.env.JWT_SECRET) {
    console.warn('Warning: JWT_SECRET not set in environment variables. Using fallback secret (not recommended for production)');
}


const JWT_SECRET = process.env.JWT_SECRET || 'mysecret';

// Input validation middleware
const validateUserInput = (data) => {
    const errors = {};
    

    if (!data.username || typeof data.username !== 'string') {
        errors.username = 'Username is required';
    } else if (data.username.length < 3 || data.username.length > 30) {
        errors.username = 'Username must be between 3 and 30 characters';
    }


    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || typeof data.email !== 'string') {
        errors.email = 'Email is required';
    } else if (!emailRegex.test(data.email)) {
        errors.email = 'Invalid email format';
    }


    if (!data.password || typeof data.password !== 'string') {
        errors.password = 'Password is required';
    } else if (data.password.length < 6) {
        errors.password = 'Password must be at least 6 characters long';
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};


const generateToken = (user) => {
    return jwt.sign(
        { 
            id: user.id, 
            email: user.email,
            username: user.username
        },
        JWT_SECRET,
        { 
            expiresIn: process.env.JWT_EXPIRES_IN || '24h',
            algorithm: 'HS256'
        }
    );
};

// Prepare user data for response (exclude sensitive information)
const prepareUserResponse = (user) => {
    return {
        id: user.id,
        username: user.username,
        email: user.email,
        status: user.status,
        created_at: user.created_at,
        updated_at: user.updated_at
    };
};

const register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Check if user already exists
        const existingUser = await findUserByEmail(email);
        if (existingUser) {
            return res.status(400).json({ success: false, message: 'Email already exists' });
        }

        // Create user
        const user = await createUser(username, email, password);

        // Prepare data to return (exclude password)
        const userData = {
            id: user.id,
            username: user.username,
            email: user.email,
            status: user.status,
            created_at: user.created_at
        };

        // Return JSON response (REST API)
        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            user: userData,
            token: jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1h' })
        });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


const getAllUsers = async (req, res) => {
    try {
        // Add pagination
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const offset = (page - 1) * limit;

        // Get total count
        const countResult = await pool.query('SELECT COUNT(*) FROM users');
        const totalUsers = parseInt(countResult.rows[0].count);

        // Get users with pagination
        const result = await pool.query(
            `SELECT id, username, email, status, created_at, updated_at 
             FROM users 
             ORDER BY created_at DESC 
             LIMIT $1 OFFSET $2`,
            [limit, offset]
        );

        const totalPages = Math.ceil(totalUsers / limit);

        res.status(200).json({
            success: true,
            message: 'Users retrieved successfully',
            data: {
                users: result.rows.map(user => ({
                    ...user,
                    created_at: new Date(user.created_at).toISOString(),
                    updated_at: user.updated_at ? new Date(user.updated_at).toISOString() : null
                })),
                pagination: {
                    total: totalUsers,
                    currentPage: page,
                    totalPages: totalPages,
                    limit: limit,
                    hasNextPage: page < totalPages,
                    hasPreviousPage: page > 1
                }
            },
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        console.error('Error in getAllUsers:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve users',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error',
            timestamp: new Date().toISOString()
        });
    }
};

// Get single user by ID
const getUserById = async (req, res) => {
  try {
    const user = await findUserById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};



const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required'
            });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid email format'
            });
        }

        const user = await findUserByEmail(email);
        if (!user) {
            return res.status(400).json({ 
                success: false, 
                message: 'Invalid credentials',
                // Being vague about the error for security
            });
        }

        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) {
            return res.status(400).json({ 
                success: false, 
                message: 'Invalid credentials',
                // Being vague about the error for security
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            { id: user.id, email: user.email },
            JWT_SECRET,
            { expiresIn: '1h' }
        );

        // Prepare user data to return (exclude password)
        const userData = {
            id: user.id,
            username: user.username,
            email: user.email,
            status: user.status,
            created_at: user.created_at
        };

        res.json({
            success: true,
            message: 'Login successful',
            user: userData,
            token
        });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


// PUT - update full user
const updateUser = async (req, res) => {
  try {
    const { username, email, status } = req.body;
    const userId = req.params.id;

    // Validate input
    const validation = validateUserInput({ username, email, password: 'dummypass' });
    if (!validation.isValid) {
      return res.status(400).json({ 
        success: false, 
        message: 'Validation failed', 
        errors: validation.errors 
      });
    }

    // Check if user exists
    const existingUser = await findUserById(userId);
    if (!existingUser) {
      return res.status(404).json({ 
        success: false, 
        message: "User not found" 
      });
    }

    // Check if email is taken by another user
    if (email !== existingUser.email) {
      const emailTaken = await findUserByEmail(email);
      if (emailTaken) {
        return res.status(400).json({ 
          success: false, 
          message: "Email already in use" 
        });
      }
    }

    const user = await updateUserById(userId, username, email, status);
    res.json({
      success: true,
      message: "User updated successfully",
      user: prepareUserResponse(user)
    });
  } catch (error) {
    console.error('Error in updateUser:', error);
    res.status(500).json({ 
      success: false, 
      message: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error' 
    });
  }
};

// PATCH - update partial user fields
const patchUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const updates = req.body;

    // Validate the fields that are being updated
    const validFields = ['username', 'email', 'status'];
    const invalidFields = Object.keys(updates).filter(field => !validFields.includes(field));
    
    if (invalidFields.length > 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid fields provided', 
        invalidFields 
      });
    }

    // If email is being updated, validate it
    if (updates.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(updates.email)) {
        return res.status(400).json({ 
          success: false, 
          message: 'Invalid email format' 
        });
      }

      // Check if email is taken
      const emailTaken = await findUserByEmail(updates.email);
      if (emailTaken && emailTaken.id !== parseInt(userId)) {
        return res.status(400).json({ 
          success: false, 
          message: 'Email already in use' 
        });
      }
    }

    // If username is being updated, validate it
    if (updates.username && (updates.username.length < 3 || updates.username.length > 30)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Username must be between 3 and 30 characters' 
      });
    }

    const user = await patchUserById(userId, updates);
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: "User not found" 
      });
    }

    res.json({ 
      success: true, 
      message: "User partially updated", 
      user: prepareUserResponse(user) 
    });
  } catch (error) {
    console.error('Error in patchUser:', error);
    res.status(500).json({ 
      success: false, 
      message: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error' 
    });
  }
};

// DELETE - remove user
const deleteUser = async (req, res) => {
  try {
    const success = await deleteUserById(req.params.id);
    if (!success) return res.status(404).json({ success: false, message: "User not found" });

    res.json({ success: true, message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


module.exports = { register, login, getAllUsers, getUserById,  updateUser, patchUser, deleteUser };
