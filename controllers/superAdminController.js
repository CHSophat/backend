const models = require ('../models/superAdminModel')
const { createSuperAdmin, getAllSuperAdmins, getSuperAdminById,  updateSuperAdmin,deleteSuperAdmin } = require('../models/superAdminModel');
const pool = require('../db');

// Create SuperAdmin
const addSuperAdmin = async (req, res) => {
  try {
    const { user_id, role, assigned_section, permissions, status } = req.body;
    const newAdmin = await createSuperAdmin(user_id, role, assigned_section, permissions, status);
    res.status(201).json({ success: true, superAdmin: newAdmin });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get all SuperAdmins
const getSuperAdmins = async (req, res) => {
  try {
    const admins = await getAllSuperAdmins();
    res.json({ success: true, superAdmins: admins });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get SuperAdmin by ID
const getSuperAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const admin = await getSuperAdminById(id);
    if (!admin) return res.status(404).json({ success: false, message: 'SuperAdmin not found' });
    res.json({ success: true, superAdmin: admin });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Update SuperAdmin
const editSuperAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedAdmin = await updateSuperAdmin(id, req.body);
    if (!updatedAdmin) return res.status(404).json({ success: false, message: 'SuperAdmin not found' });
    res.json({ success: true, superAdmin: updatedAdmin });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Delete SuperAdmin
const removeSuperAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await deleteSuperAdmin(id);
    if (!deleted) return res.status(404).json({ success: false, message: 'SuperAdmin not found' });
    res.json({ success: true, message: 'SuperAdmin deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


module.exports = { addSuperAdmin, getSuperAdmins,  getSuperAdmin, editSuperAdmin, removeSuperAdmin };
