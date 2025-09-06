const Report = require('../models/reportModel');

// Create report
exports.createReport = async (req, res) => {
  try {
    const { reported_by, post_id, comment_id, reason } = req.body;
    const newReport = await Report.createReport(reported_by, post_id, comment_id, reason);
    res.status(201).json({ success: true, data: newReport });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get all reports
exports.getAllReports = async (req, res) => {
  try {
    const reports = await Report.getAllReports();
    res.json({ success: true, data: reports });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get report by ID
exports.getReportById = async (req, res) => {
  try {
    const report = await Report.getReportById(req.params.id);
    if (!report) return res.status(404).json({ success: false, message: 'Report not found' });
    res.json({ success: true, data: report });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Update report status
exports.updateReportStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const updated = await Report.updateReportStatus(req.params.id, status);
    if (!updated) return res.status(404).json({ success: false, message: 'Report not found' });
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Delete report
exports.deleteReport = async (req, res) => {
  try {
    await Report.deleteReport(req.params.id);
    res.json({ success: true, message: 'Report deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
