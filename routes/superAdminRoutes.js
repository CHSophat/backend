const express = require('express');
const router = express.Router();

// Import controller
const { addSuperAdmin, getSuperAdmins, getSuperAdmin, editSuperAdmin, removeSuperAdmin } = require('../controllers/superAdminController');


// POST /api/superadmins
router.post('/', addSuperAdmin);


// GET /api/superadmins
router.get('/', getSuperAdmins);


// GET /api/superadmins/:id
router.get('/:id', getSuperAdmin);


// PUT /api/superadmins/:id
router.put('/:id', editSuperAdmin);


// PATCH /api/superadmins/:id
router.patch('/:id', editSuperAdmin);


// DELETE /api/superadmins/:id
router.delete('/:id', removeSuperAdmin);


router.get('/', (req, res) => {
    res.json({ 
        message: "User API is working!",
        endpoints: {
            "GET /api/superadmins/all": "Get all super admins",
            "GET /api/superadmins/:id": "Get super admin by ID",
            "POST /api/superadmins/register": "Register new super admin",
            "POST /api/superadmins/login": "Login super admin",
            "PUT /api/superadmins/:id": "Update full super admin",
            "PATCH /api/superadmins/:id": "Update partial super admin",
            "DELETE /api/superadmins/:id": "Delete user"
        }
    });
});


module.exports = router;
