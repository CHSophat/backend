const adminService = require('../models/adminModel');

// Create admin
exports.createAdmin = async (req, res) => {
  try {
    const { user_id, assigned_section, permissions, status } = req.body;
    const admin = await adminService.createAdmin(user_id, assigned_section, permissions, status);
    res.status(201).json(admin);
  } catch (err) {
    console.error('Error creating admin:', err);
    res.status(500).json({ error: 'Failed to create admin' });
  }
};

// Get all admins
exports.getAllAdmins = async (req, res) => {
  try {
    const admins = await adminService.getAllAdmins();
    res.json(admins);
  } catch (err) {
    console.error('Error fetching admins:', err);
    res.status(500).json({ error: 'Failed to fetch admins' });
  }
};

// Get admin by ID
exports.getAdminById = async (req, res) => {
  try {
    const { id } = req.params;
    const admin = await adminService.getAdminById(id);
    if (!admin) return res.status(404).json({ error: 'Admin not found' });
    res.json(admin);
  } catch (err) {
    console.error('Error fetching admin:', err);
    res.status(500).json({ error: 'Failed to fetch admin' });
  }
};

// Update admin
exports.updateAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { assigned_section, permissions, status } = req.body;
    const updated = await adminService.updateAdmin(id, assigned_section, permissions, status);
    if (!updated) return res.status(404).json({ error: 'Admin not found' });
    res.json(updated);
  } catch (err) {
    console.error('Error updating admin:', err);
    res.status(500).json({ error: 'Failed to update admin' });
  }
};

// Delete admin
exports.deleteAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    await adminService.deleteAdmin(id);
    res.json({ message: 'Admin deleted successfully' });
  } catch (err) {
    console.error('Error deleting admin:', err);
    res.status(500).json({ error: 'Failed to delete admin' });
  }
};
