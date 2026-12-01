const DeleteStaffModal = ({
  isOpen,
  staff,
  onClose,
  onConfirm,
  loading,
}) => {
  if (!isOpen || !staff) {
    return null;
  }

  return (
    <div className="staff-modal-overlay">
      <div className="delete-staff-modal">
        <div className="delete-staff-content">
          <h2>Delete Staff</h2>

          <p>
            Are you sure you want to delete{" "}
            <strong>{staff.name}</strong>?
          </p>

          <span>
            This action cannot be undone.
          </span>
        </div>

        <div className="delete-staff-actions">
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
            {loading ? "Deleting..." : "Delete Staff"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteStaffModal;