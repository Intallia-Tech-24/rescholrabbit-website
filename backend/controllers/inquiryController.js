const Inquiry = require("../models/Inquiry");

// Public: POST /api/inquiries
const createInquiry = async (req, res) => {
  try {
    const { name, email, role, organization, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res
        .status(400)
        .json({ message: "Name, email, subject, and message are required" });
    }

    const inquiry = await Inquiry.create({
      name,
      email,
      role,
      organization,
      subject,
      message,
    });

    res.status(201).json(inquiry);
  } catch (error) {
    res.status(500).json({ message: "Failed to submit inquiry" });
  }
};

// Admin: GET /api/inquiries
const getAllInquiries = async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    res.json(inquiries);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch inquiries" });
  }
};

// Admin: PATCH /api/inquiries/:id/status
const toggleInquiryStatus = async (req, res) => {
  try {
    const inquiry = await Inquiry.findById(req.params.id);
    if (!inquiry) return res.status(404).json({ message: "Inquiry not found" });

    inquiry.status = inquiry.status === "New" ? "Reviewed" : "New";
    const updated = await inquiry.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Failed to update inquiry status" });
  }
};

// Admin: DELETE /api/inquiries/:id
const deleteInquiry = async (req, res) => {
  try {
    const inquiry = await Inquiry.findById(req.params.id);
    if (!inquiry) return res.status(404).json({ message: "Inquiry not found" });

    await inquiry.deleteOne();
    res.json({ message: "Inquiry deleted" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete inquiry" });
  }
};

module.exports = {
  createInquiry,
  getAllInquiries,
  toggleInquiryStatus,
  deleteInquiry,
};