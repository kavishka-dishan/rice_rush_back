const DeleteFoodModal = ({
  isOpen,
  food,
  onClose,
  onConfirm,
  loading,
}) => {
  if (!isOpen || !food) {
    return null;
  }

  return (
    <div className="food-modal-overlay">
      <div className="delete-food-modal">
        <div className="delete-modal-content">
          <h2>Delete Food</h2>

          <p>
            Are you sure you want to delete{" "}
            <strong>{food.name}</strong>?
          </p>

          <p className="delete-warning">
            This action cannot be undone.
          </p>
        </div>

        <div className="delete-modal-actions">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? "Deleting..." : "Delete Food"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteFoodModal;