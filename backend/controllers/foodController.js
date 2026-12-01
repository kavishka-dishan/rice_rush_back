
const Food = require("../models/Food");
const cloudinary = require("../config/cloudinary");

// Upload image buffer to Cloudinary
const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "ricerush/foods",
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }

        if (!result) {
          return reject(new Error("Cloudinary upload failed"));
        }

        resolve(result);
      }
    );

    stream.end(buffer);
  });
};

// GET all foods
const getFoods = async (req, res) => {
  try {
    const foods = await Food.find().sort({ createdAt: -1 });

    res.status(200).json({
      message: "Getting Foods Successfully",
      foods,
    });
  } catch (error) {
    console.error("Get Foods error:", error);

    res.status(500).json({
      message: "Failed to get foods",
    });
  }
};

// CREATE food
const createFood = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
    } = req.body;

    if (
      !name ||
      !description ||
      price === undefined ||
      !category
    ) {
      return res.status(400).json({
        message: "All food fields are required",
      });
    }

    const numericPrice = Number(price);

    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      return res.status(400).json({
        message: "Price must be greater than 0",
      });
    }

    if (!req.file || !req.file.buffer) {
      return res.status(400).json({
        message: "Food image is required",
      });
    }

    // Upload image to Cloudinary
    const uploadedImage = await uploadToCloudinary(
      req.file.buffer
    );

    // Save food with Cloudinary image URL
    const food = await Food.create({
      name,
      description,
      price: numericPrice,
      category,
      image: uploadedImage.secure_url,
    });

    res.status(201).json({
      message: "Food created successfully",
      food,
    });
  } catch (error) {
    console.error("Create food error:", error);

    res.status(500).json({
      message: "Failed to create food",
    });
  }
};

// UPDATE food
const updateFood = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
    } = req.body;

    if (
      !name ||
      !description ||
      price === undefined ||
      !category
    ) {
      return res.status(400).json({
        message: "All food fields are required",
      });
    }

    const numericPrice = Number(price);

    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      return res.status(400).json({
        message: "Price must be greater than 0",
      });
    }

    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({
        message: "Food not found",
      });
    }

    // Update food details
    food.name = name;
    food.description = description;
    food.price = numericPrice;
    food.category = category;

    // Replace image only when a new image is selected
    if (req.file) {
      const uploadedImage = await uploadToCloudinary(
        req.file.buffer
      );

      food.image = uploadedImage.secure_url;
    }

    await food.save();

    res.status(200).json({
      message: "Food updated successfully",
      food,
    });
  } catch (error) {
    console.error("Update food error:", error);

    res.status(500).json({
      message: "Failed to update food",
    });
  }
};

// DELETE food
const deleteFood = async (req, res) => {
  try {
    const food = await Food.findByIdAndDelete(
      req.params.id
    );

    if (!food) {
      return res.status(404).json({
        message: "Food not found",
      });
    }

    res.status(200).json({
      message: "Food deleted successfully",
    });
  } catch (error) {
    console.error("Delete food error:", error);

    res.status(500).json({
      message: "Failed to delete food",
    });
  }
};

// UPDATE food availability
const updateFoodAvailability = async (req, res) => {
  try {
    const { available } = req.body;

    if (typeof available !== "boolean") {
      return res.status(400).json({
        message: "Available must be true or false",
      });
    }

    const food = await Food.findByIdAndUpdate(
      req.params.id,
      { available },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!food) {
      return res.status(404).json({
        message: "Food not found",
      });
    }

    res.status(200).json({
      message: "Food availability updated successfully",
      food,
    });
  } catch (error) {
    console.error("Update food availability error:", error);

    res.status(500).json({
      message: "Failed to update food availability",
    });
  }
};

module.exports = {
  getFoods,
  createFood,
  updateFood,
  deleteFood,
  updateFoodAvailability,
};
