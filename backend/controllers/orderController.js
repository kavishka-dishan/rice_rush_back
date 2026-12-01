const Order = require("../models/Order");

//Create Order
const createOrder = async (req, res) => {
  try {
    const { customer, items, paymentMethod, subtotal, deliveryFee, total } =
      req.body;

    const order = await Order.create({
      customer,
      items,
      paymentMethod,
      subtotal,
      deliveryFee,
      total,
    });

    res.status(201).json({
      message: "Order created successfully",
      order,
    });
  } catch (error) {
    console.error("Order error: ", error);

    res.status(500).json({
      message: "Failed to create order",
    });
  }
};

//getOrder
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    res.status(200).json({
      orders,
    });
  } catch (error) {
    console.error("Get orders error: ", error);

    res.status(500).json({
      message: "Failed to get orders",
    });
  }
};

//Update Order Status
const updateOrderStatus = async (req, res) => {

  try {
    const {status} = req.body;

    const allowedStatuses = [
      "Pending",
      "Confirmed",
      "Preparing",
      "Out for Delivery",
      "Delivered",
      "Cancelled",
    ];

    if(!status || !allowedStatuses.includes(status)){
      return res.status(400).json({
        message: "Invalid order Status",
      });
    }

    const order = await Order.findById(req.params.id);

    if(!order){
      return res.status(404).json({
        message:"Order not Found",
      });
    }

    const allowedTransactions = {
      Pending:["Confirmed", "Cancelled"],
      Confirmed:["Preparing", "Cancelled"],
      Preparing: ["Out for Delivery", "Cancelled"],
      "Out for Delivery": ["Delivered"],
      Delivered:[],
      Cancelled:[],
    };

    const currentStatus = order.status;

    if(!allowedTransactions[currentStatus].includes(status)){
      return res.status(400).json({
        message: `Cannot change order from ${currentStatus} to ${status}`,
      });
    }

    order.status = status;

    await order.save();

    res.status(200).json({
      message:"Order status updated successfully",
      order
    })

  }catch(error){

    console.error("Update order status: ", error);

    res.status(500).json({
      message:"Failed to update order status",
    });

  }
};

module.exports = { createOrder, getOrders, updateOrderStatus };
