//import axios from "axios";

import api from "./api";

const API_URL = "/orders";

export const getOrders = async () => {
  const response = await api.get(API_URL);

  return response.data.orders;
};

export const updateOrderStatus = async (orderId, status) => {
  const response = await api.patch(
    `${API_URL}/${orderId}/status`,
    { status }
  );

  return response.data.order;
};
