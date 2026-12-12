const express = require("express");
const protectAdmin = require("../middleware/authMiddleware");
const {
  createInquiry,
  getAllInquiries,
  toggleInquiryStatus,
  deleteInquiry,
} = require("../controllers/inquiryController");

const router = express.Router();

router.post("/", createInquiry);
router.get("/", protectAdmin, getAllInquiries);
router.patch("/:id/status", protectAdmin, toggleInquiryStatus);
router.delete("/:id", protectAdmin, deleteInquiry);

module.exports = router;