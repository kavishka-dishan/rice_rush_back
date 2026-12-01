import { useEffect, useState } from "react";

const initialForm = {
  name: "",
  description: "",
  price: "",
  category: "",
  image: null,
};

const FoodFormModal = ({ isOpen, food, onClose, onSubmit, loading }) => {
  const [formData, setFormData] = useState(initialForm);

  const [errors, setErrors] = useState({});

  const isEditMode = Boolean(food);

  useEffect(() => {
    if (food) {
      setFormData({
        name: food.name || "",
        description: food.description || "",
        price: food.price || "",
        category: food.category || "",
        image: null,
      });
    } else {
      setFormData(initialForm);
    }

    setErrors({});
  }, [food, isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Food name is required";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }

    if (!formData.price || Number(formData.price) <= 0) {
      newErrors.price = "Price must be greater than 0";
    }

    if (!formData.category.trim()) {
      newErrors.category = "Category is required";
    }

    if (!isEditMode && !formData.image) {
      newErrors.image = "Food image is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    onSubmit({
      name: formData.name.trim(),
      description: formData.description.trim(),
      price: Number(formData.price),
      category: formData.category.trim(),
      image: formData.image,
    });
  };

  return (
    <div className="food-modal-overlay">
      <div className="food-form-modal">
        <div className="food-modal-header">
          <h2>{isEditMode ? "Edit Food" : "Add Food"}</h2>

          <button type="button" onClick={onClose} disabled={loading}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Food Name</label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter food name"
            />

            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label>Description</label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter food description"
              rows="4"
            />

            {errors.description && (
              <span className="form-error">{errors.description}</span>
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Price</label>

              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="Enter price"
                min="1"
              />

              {errors.price && (
                <span className="form-error">{errors.price}</span>
              )}
            </div>

            <div className="form-group">
              <label>Category</label>

              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="e.g. Chicken"
              />

              {errors.category && (
                <span className="form-error">{errors.category}</span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label>Food Image</label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0] || null;

                setFormData((current) => ({
                  ...current,
                  image: file,
                }));

                setErrors((current) => ({
                  ...current,
                  image: "",
                }));
              }}
            />

            {errors.image && <span className="form-error">{errors.image}</span>}
          </div>

          <div className="food-modal-actions">
            <button type="button" onClick={onClose} disabled={loading}>
              Cancel
            </button>

            <button type="submit" disabled={loading}>
              {loading ? "Saving..." : isEditMode ? "Update Food" : "Add Food"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FoodFormModal;
