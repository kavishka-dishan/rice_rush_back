const express = require("express");

const { createOrder, getOrders, updateOrderStatus } = require("../controllers/orderController");

// Protect routes and verify the logged-in user
const { protect } = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");


const router = express.Router();

router.post("/", createOrder);

router.get(
  "/",
  protect,
  allowRoles("Admin", "Staff"),
  getOrders
);

router.patch(
  "/:id/status",
  protect,
  allowRoles("Admin", "Staff"),
  updateOrderStatus
);


module.exports = router;