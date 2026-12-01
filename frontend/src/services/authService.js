import axios from "axios";

const API_URL = process.env.REACT_APP_BACKEND_URL;

export const loginUser = async (loginData) => {
    const response = await axios.post(
        `${API_URL}/api/auth/login`,
        loginData
    );

    return response.data;
};