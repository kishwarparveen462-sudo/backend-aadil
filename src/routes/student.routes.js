const express = require("express");
const router = express.Router();
const Student = require("../models/student.model");

// ✅ Register Student API
router.post("/register", async (req, res) => {
  try {
    const { name, email, phone, address } = req.body;

    // Validation
    if (!name || !email || !phone || !address) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Check existing user
    const existingStudent = await Student.findOne({ email });

    if (existingStudent) {
      return res.status(400).json({
        success: false,
        message: "Student already exists",
      });
    }

    // Create student
    const student = await Student.create({
      name,
      email,
      phone,
      address,
    });

    res.status(201).json({
      success: true,
      message: "Student registered successfully 🎉",
      data: student,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
});

module.exports = router;