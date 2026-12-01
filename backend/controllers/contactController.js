const Contact = require("../models/contactModel");

// Send contact message
const createContact = async (req, res) => {

  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        message: "Please fill all fields.",
      });
    }

    const contact = await Contact.create({
      name,
      email,
      subject,
      message,
    });

    res.status(201).json({
      message: "Message sent successfully.",
      contact,
    });

  } catch (error) {
    console.error("Create contact error:", error);

    res.status(500).json({
      message: "Failed to send message.",
    });
  }
};

// Get all contact messages
const getContacts = async (req, res) => {

  try {
    const contacts = await Contact.find().sort({
      createdAt: -1,
    });

    res.status(200).json(contacts);

  } catch (error) {
    console.error("Get contacts error:", error);

    res.status(500).json({
      message: "Failed to load messages.",
    });
  }
  
};

module.exports = {
  createContact,
  getContacts,
};