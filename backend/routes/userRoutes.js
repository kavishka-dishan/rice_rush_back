const express = require("express");

const {
  createStaff,
  getStaff,
  updateStaff,
  deleteStaff,
} = require("../controllers/userController");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/roleMiddleware");

const router = express.Router();

router.get(
  "/staff",
  protect,
  adminOnly,
  getStaff
);

router.post(
  "/staff",
  protect,
  adminOnly,
  createStaff
);

router.patch(
  "/staff/:id",
  protect,
  adminOnly,
  updateStaff
);

router.delete(
  "/staff/:id",
  protect,
  adminOnly,
  deleteStaff
);

module.exports = router;