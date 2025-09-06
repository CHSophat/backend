const express = require('express');
const router = express.Router();
const memberController = require('../controllers/memberController');

// REST API endpoints
router.post('/', memberController.createMember);      // Create
router.get('/', memberController.getAllMembers);      // Get all
router.get('/:id', memberController.getMemberById);   // Get one
router.put('/:id', memberController.updateMember);    // Update
router.delete('/:id', memberController.deleteMember); // Delete

module.exports = router;
