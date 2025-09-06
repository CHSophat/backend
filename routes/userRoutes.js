const express = require('express');
const router = express.Router();

// Import your controller functions
const { 
    register, 
    login, 
    getAllUsers, 
    getUserById,
    updateUser, 
    patchUser, 
    deleteUser 
} = require('../controllers/userController');


router.get('/all', getAllUsers);


router.post('/register', register);


router.post('/login', login);


router.get('/:id', getUserById);


router.put('/:id', updateUser);


router.patch('/:id', patchUser);


router.delete('/:id', deleteUser);


router.get('/', (req, res) => {
    res.json({ 
        message: "User API is working!",
        endpoints: {
            "GET /api/users/all": "Get all users",
            "GET /api/users/:id": "Get user by ID",
            "POST /api/users/register": "Register new user",
            "POST /api/users/login": "Login user",
            "PUT /api/users/:id": "Update full user",
            "PATCH /api/users/:id": "Update partial user",
            "DELETE /api/users/:id": "Delete user"
        }
    });
});

module.exports = router;
