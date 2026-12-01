import { useEffect, useState } from "react";

const initialForm = {
  name: "",
  email: "",
  password: "",
};

const StaffFormModal = ({
  isOpen,
  staff,
  onClose,
  onSubmit,
  loading,
}) => {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const isEditMode = Boolean(staff);

  useEffect(() => {
    if (staff) {
      setFormData({
        name: staff.name || "",
        email: staff.email || "",
        password: "",
      });
    } else {
      setFormData(initialForm);
    }

    setErrors({});
  }, [staff, isOpen]);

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
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    }

    if (!isEditMode && !formData.password) {
      newErrors.password = "Password is required";
    }

    if (
      formData.password &&
      formData.password.length < 6
    ) {
      newErrors.password =
        "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    const data = {
      name: formData.name.trim(),
      email: formData.email.trim(),
    };

    if (formData.password) {
      data.password = formData.password;
    }

    onSubmit(data);
  };

  return (
    <div className="staff-modal-overlay">
      <div className="staff-form-modal">
        <div className="staff-modal-header">
          <div>
            <span>Staff Management</span>

            <h2>
              {isEditMode
                ? "Edit Staff"
                : "Add Staff"}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="staff-form-group">
            <label>Name</label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter staff name"
            />

            {errors.name && (
              <small>{errors.name}</small>
            )}
          </div>

          <div className="staff-form-group">
            <label>Email</label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="staff@ricerush.com"
            />

            {errors.email && (
              <small>{errors.email}</small>
            )}
          </div>

          <div className="staff-form-group">
            <label>
              Password{" "}
              {isEditMode && "(optional)"}
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder={
                isEditMode
                  ? "Leave blank to keep current password"
                  : "Minimum 6 characters"
              }
            />

            {errors.password && (
              <small>{errors.password}</small>
            )}
          </div>

          <div className="staff-modal-actions">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
            >
              {loading
                ? "Saving..."
                : isEditMode
                ? "Update Staff"
                : "Create Staff"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StaffFormModal;