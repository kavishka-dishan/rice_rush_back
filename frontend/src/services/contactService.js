import axios from "axios";


const API_URL = process.env.API_URL;

export const sendContactMessage = async (contactData) => {
  const response = await axios.post(`${API_URL}/api/contact`, contactData);

  return response.data;
};

export const getContactMessages = async () => {
  const response = await axios.get(API_URL);

  return response.data;
};