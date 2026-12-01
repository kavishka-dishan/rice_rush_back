const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");

const User = require("../models/User");

dotenv.config();

const createAdmin = async () => {

  try {
    await mongoose.connect(process.env.MONGO_URI);

    const existingAdmin = await User.findOne({
      role: "Admin",
    });

    if (existingAdmin) {
      console.log("Admin account already exists.");
      process.exit(0);
    }

    const password = "Admin@123";

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await User.create({
      name: "Rice Rush Admin",
      email: "admin@ricerush.com",
      password: hashedPassword,
      role: "Admin",
    });

    console.log("Admin account created successfully.");
    console.log(`Email: ${admin.email}`);
    console.log(`Password: ${password}`);

    process.exit(0);

  } catch (error) {

    console.error("Create admin error:", error.message);
    process.exit(1);
    
  }
};

createAdmin();