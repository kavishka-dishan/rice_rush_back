const express = require("express");

const router = express.Router();

const {
  getFoods,
  createFood,
  updateFood,
  deleteFood,
  updateFoodAvailability,
} = require("../controllers/foodController");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/roleMiddleware");

const uploadFoodImage = require("../middleware/uploadFoodImage");

// Check middleware
console.log("uploadFoodImage:", typeof uploadFoodImage);
console.log("uploadFoodImage.single:", typeof uploadFoodImage.single);

// GET foods
router.get("/", getFoods);

console.log("protect:", typeof protect);
console.log("adminOnly:", typeof adminOnly);
console.log("createFood:", typeof createFood);
console.log("upload.single:", typeof uploadFoodImage.single);

// CREATE food
router.post(
  "/",
  protect,
  adminOnly,
  uploadFoodImage.single("image"),
  createFood
);

// UPDATE food
router.put(
  "/:id",
  protect,
  adminOnly,
  uploadFoodImage.single("image"),
  updateFood
);

// DELETE food
router.delete(
  "/:id",
  protect,
  adminOnly,
  deleteFood
);

// UPDATE availability
router.patch(
  "/:id/availability",
  protect,
  adminOnly,
  updateFoodAvailability
);

module.exports = router;