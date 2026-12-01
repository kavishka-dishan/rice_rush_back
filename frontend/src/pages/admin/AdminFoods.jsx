import { useEffect, useState } from "react";
import "../../styles/adminFoods.css";

import {
  getFoods,
  createFood,
  updateFood,
  deleteFood,
  updateFoodAvailability,
} from "../../services/foodService";

import FoodTable from "../../components/admin/FoodTable";
import FoodFormModal from "../../components/admin/FoodFormModal";
import DeleteFoodModal from "../../components/admin/DeleteFoodModal";

const AdminFoods = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedFood, setSelectedFood] = useState(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [foodToDelete, setFoodToDelete] = useState(null);

  const fetchFoods = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getFoods();
      setFoods(data);
    } catch (error) {
      console.error("Fetch foods error:", error);
      setError("Failed to load foods.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  const handleOpenAdd = () => {
    setSelectedFood(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (food) => {
    setSelectedFood(food);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    if (actionLoading) return;

    setIsFormOpen(false);
    setSelectedFood(null);
  };

  const handleSubmitFood = async (foodData) => {

    try {
      setActionLoading(true);
      setError("");

      if (selectedFood) {
        const updatedFood = await updateFood(
          selectedFood._id,
          foodData
        );

        setFoods((currentFoods) =>
          currentFoods.map((food) =>
            food._id === updatedFood._id
              ? updatedFood
              : food
          )
        );
      } else {
        const newFood = await createFood(foodData);

        setFoods((currentFoods) => [
          newFood,
          ...currentFoods,
        ]);
      }

      handleCloseForm();
    } catch (error) {
      console.error("Save food error:", error);
      setError("Failed to save food.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleOpenDelete = (foodId) => {
    const food = foods.find((item) => item._id === foodId);

    if (!food) return;

    setFoodToDelete(food);
    setIsDeleteOpen(true);
  };

  const handleCloseDelete = () => {
    if (actionLoading) return;

    setIsDeleteOpen(false);
    setFoodToDelete(null);
  };

  const handleConfirmDelete = async () => {
    if (!foodToDelete) return;

    try {
      setActionLoading(true);
      setError("");

      await deleteFood(foodToDelete._id);

      setFoods((currentFoods) =>
        currentFoods.filter(
          (food) => food._id !== foodToDelete._id
        )
      );

      handleCloseDelete();
    } catch (error) {
      console.error("Delete food error:", error);
      setError("Failed to delete food.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleAvailabilityChange = async (
    foodId,
    available
  ) => {
    try {
      setError("");

      const updatedFood = await updateFoodAvailability(
        foodId,
        available
      );

      setFoods((currentFoods) =>
        currentFoods.map((food) =>
          food._id === updatedFood._id
            ? updatedFood
            : food
        )
      );
    } catch (error) {
      console.error(
        "Update availability error:",
        error
      );

      setError("Failed to update food availability.");
    }
  };

  return (
    <div className="admin-foods-page">
      <div className="admin-foods-header">
        <div>
          <h1>Food Management</h1>
          <p>Manage your Rice Rush food menu.</p>
        </div>

        <button
          type="button"
          className="add-food-btn"
          onClick={handleOpenAdd}
        >
          + Add Food
        </button>
      </div>

      {error && (
        <div className="food-error">
          {error}
        </div>
      )}

      {loading ? (
        <div className="food-loading">
          Loading foods...
        </div>
      ) : foods.length === 0 ? (
        <div className="food-empty">
          <h3>No foods found</h3>
          <p>Add your first food item to the menu.</p>

          <button
            type="button"
            onClick={handleOpenAdd}
          >
            Add Food
          </button>
        </div>
      ) : (
        <FoodTable
          foods={foods}
          onEdit={handleOpenEdit}
          onDelete={handleOpenDelete}
          onAvailabilityChange={
            handleAvailabilityChange
          }
        />
      )}

      <FoodFormModal
        isOpen={isFormOpen}
        food={selectedFood}
        onClose={handleCloseForm}
        onSubmit={handleSubmitFood}
        loading={actionLoading}
      />

      <DeleteFoodModal
        isOpen={isDeleteOpen}
        food={foodToDelete}
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
        loading={actionLoading}
      />
    </div>
  );
};

export default AdminFoods;