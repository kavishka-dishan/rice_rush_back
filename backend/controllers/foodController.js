const Food = require("../models/Food");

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

    if (Number(price) <= 0) {
      return res.status(400).json({
        message: "Price must be greater than 0",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: "Food image is required",
      });
    }

    const food = await Food.create({
      name,
      description,
      price: Number(price),
      category,
      image: `/uploads/foods/${req.file.filename}`,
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

    if (Number(price) <= 0) {
      return res.status(400).json({
        message: "Price must be greater than 0",
      });
    }

    const updateData = {
      name,
      description,
      price: Number(price),
      category,
    };

    // Only replace image when a new image is selected
    if (req.file) {
      updateData.image =
        `/uploads/foods/${req.file.filename}`;
    }

    const food = await Food.findByIdAndUpdate(
      req.params.id,
      updateData,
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
    console.error(
      "Update food availability error:",
      error
    );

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