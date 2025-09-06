const Member = require('../models/memberModel');
const bcrypt = require('bcryptjs');
const { validationResult } = require('express-validator');

// Create member
exports.createMember = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { name, email, password, status } = req.body;

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newMember = await Member.createMember(name, email, hashedPassword, status);
    res.status(201).json({ success: true, data: newMember });
  } catch (error) {
    console.error('Create member error:', error);
    res.status(500).json({ success: false, message: 'Server error while creating member' });
  }
};

// Get all members
exports.getAllMembers = async (req, res) => {
  try {
    const members = await Member.getAllMembers();
    res.json({ success: true, data: members });
  } catch (error) {
    console.error('Get all members error:', error);
    res.status(500).json({ success: false, message: 'Server error while fetching members' });
  }
};

// Get member by ID
exports.getMemberById = async (req, res) => {
  try {
    const member = await Member.getMemberById(req.params.id);
    if (!member) {
      return res.status(404).json({ success: false, message: 'Member not found' });
    }
    res.json({ success: true, data: member });
  } catch (error) {
    console.error('Get member by ID error:', error);
    res.status(500).json({ success: false, message: 'Server error while fetching member' });
  }
};

// Update member
exports.updateMember = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { name, email, status } = req.body;
    const updatedMember = await Member.updateMember(req.params.id, name, email, status);
    
    if (!updatedMember) {
      return res.status(404).json({ success: false, message: 'Member not found' });
    }
    
    res.json({ success: true, data: updatedMember });
  } catch (error) {
    console.error('Update member error:', error);
    res.status(500).json({ success: false, message: 'Server error while updating member' });
  }
};

// Delete member
exports.deleteMember = async (req, res) => {
  try {
    const memberExists = await Member.getMemberById(req.params.id);
    if (!memberExists) {
      return res.status(404).json({ success: false, message: 'Member not found' });
    }

    await Member.deleteMember(req.params.id);
    res.json({ success: true, message: 'Member deleted successfully' });
  } catch (error) {
    console.error('Delete member error:', error);
    res.status(500).json({ success: false, message: 'Server error while deleting member' });
  }
};
