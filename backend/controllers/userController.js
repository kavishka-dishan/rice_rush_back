const bcrypt = require("bcryptjs");

const User = require("../models/User");

//Get Staff
const getStaff = async (req, res) => {
  try {
    const staff = await User.find({ role: "Staff" })
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Staff retrieved successfully",
      staff,
    });

  } catch (error) {
    console.error("Get staff error:", error);

    res.status(500).json({
      message: "Failed to get staff",
    });
  }
};

//Create Staff
const createStaff = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters",
      });
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (existingUser) {
      return res.status(409).json({
        message: "A user with this email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const staff = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      role: "Staff",
    });

    res.status(201).json({
      message: "Staff account created successfully",
      user: {
        id: staff._id,
        name: staff.name,
        email: staff.email,
        role: staff.role,
      },
    });
    
  } catch (error) {
    console.error("Create staff error:", error);

    res.status(500).json({
      message: "Failed to create staff account",
    });
  }
};


//Update Staff
const updateStaff = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        message: "Name and email are required",
      });
    }

    const staff = await User.findOne({
      _id: req.params.id,
      role: "Staff",
    });

    if (!staff) {
      return res.status(404).json({
        message: "Staff member not found",
      });
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase().trim(),
      _id: { $ne: req.params.id },
    });

    if (existingUser) {
      return res.status(409).json({
        message: "A user with this email already exists",
      });
    }

    staff.name = name.trim();
    staff.email = email.toLowerCase().trim();

    if (password) {
      if (password.length < 6) {
        return res.status(400).json({
          message: "Password must be at least 6 characters",
        });
      }

      staff.password = await bcrypt.hash(password, 10);
    }

    await staff.save();

    res.status(200).json({
      message: "Staff updated successfully",
      user: {
        id: staff._id,
        name: staff.name,
        email: staff.email,
        role: staff.role,
      },
    });
  } catch (error) {
    console.error("Update staff error:", error);

    res.status(500).json({
      message: "Failed to update staff",
    });
  }
};


//Delete Staff
const deleteStaff = async (req, res) => {

  try {
    const staff = await User.findOneAndDelete({
      _id: req.params.id,
      role: "Staff",
    });

    if (!staff) {
      return res.status(404).json({
        message: "Staff member not found",
      });
    }

    res.status(200).json({
      message: "Staff deleted successfully",
    });
    
  } catch (error) {
    console.error("Delete staff error:", error);

    res.status(500).json({
      message: "Failed to delete staff",
    });
  }
};

module.exports = {
  createStaff,
  getStaff,
  updateStaff,
  deleteStaff,
};