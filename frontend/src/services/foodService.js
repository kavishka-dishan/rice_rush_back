import api from "./api";

const API_URL = "/foods";

export const getFoods = async () => {
  const response = await api.get(API_URL);

  return response.data.foods;
};

export const createFood = async (foodData) => {
  console.log("FOOD DATA:", foodData);
  console.log("IMAGE:", foodData.image);

  const formData = new FormData();

  formData.append("name", foodData.name);
  formData.append("description", foodData.description);
  formData.append("price", foodData.price);
  formData.append("category", foodData.category);

  if (foodData.image) {
    formData.append("image", foodData.image);
  }

  console.log("FORM DATA IMAGE:", formData.get("image"));

  const response = await api.post("/foods", formData);

  return response.data.food;
};

export const updateFood = async (id, foodData) => {
  const formData = new FormData();

  formData.append("name", foodData.name);
  formData.append("description", foodData.description);
  formData.append("price", foodData.price);
  formData.append("category", foodData.category);

  if (foodData.image) {
    formData.append("image", foodData.image);
  }

  const response = await api.put(
    `/foods/${id}`,
    formData
  );

  return response.data.food;
};
export const deleteFood = async (foodId) => {
  const response = await api.delete(
    `${API_URL}/${foodId}`
  );

  return response.data;
};

export const updateFoodAvailability = async (
  foodId,
  available
) => {
  const response = await api.patch(
    `${API_URL}/${foodId}/availability`,
    { available }
  );

  return response.data.food;
};