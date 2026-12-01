import api from "./api";

const API_URL = "/users";

export const getStaff = async () => {
  const response = await api.get(`${API_URL}/staff`);

  return response.data.staff;
};

export const createStaff = async (staffData) => {
  const response = await api.post(`${API_URL}/staff`, staffData);

  return response.data.user;
};

export const updateStaff = async (staffId, staffData) => {
  const response = await api.patch(`${API_URL}/staff/${staffId}`, staffData);

  return response.data.user;
};

export const deleteStaff = async (staffId) => {
  const response = await api.delete(`${API_URL}/staff/${staffId}`);

  return response.data;
};
