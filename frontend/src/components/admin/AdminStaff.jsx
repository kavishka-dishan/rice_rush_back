import { useState, useEffect } from "react";

import "../../styles/adminStaff.css";

import {
  getStaff,
  createStaff,
  updateStaff,
  deleteStaff,
} from "../../services/userService";

import StaffFormModal from "../../components/admin/StaffFormModal";
import DeleteStaffModal from "../../components/admin/DeleteStaffModal";

const AdminStaff = () => {
  const [staff, setStaff] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const [error, setError] = useState("");
  const [selectedStaff, setSelectedStaff] = useState(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [staffToDelete, setStaffToDelete] = useState(null);

  useEffect(() => {
    const loadStaff = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getStaff();

        setStaff(data);
      } catch (error) {
        console.error("Load staff error:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load staff."
        );
      } finally {
        setLoading(false);
      }
    };

    loadStaff();
  }, []);

  const handleOpenAdd = () => {
    setSelectedStaff(null);
    setIsModalOpen(true);
  };

  const handleEditStaff = (member) => {
    setSelectedStaff(member);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    if (actionLoading) return;

    setIsModalOpen(false);
    setSelectedStaff(null);
  };

  const handleSubmitStaff = async (staffData) => {
    try {
      setActionLoading(true);
      setError("");

      if (selectedStaff) {
        const updatedStaff = await updateStaff(
          selectedStaff._id,
          staffData
        );

        setStaff((current) =>
          current.map((member) =>
            member._id === updatedStaff.id
              ? updatedStaff
              : member
          )
        );
      } else {
        const newStaff = await createStaff(staffData);

        setStaff((current) => [
          newStaff,
          ...current,
        ]);
      }

      setIsModalOpen(false);
      setSelectedStaff(null);
    } catch (error) {
      console.error("Save staff error:", error);

      setError(
        error.response?.data?.message ||
          "Failed to save staff."
      );
    } finally {
      setActionLoading(false);
    }
  };

  const handleOpenDelete = (member) => {
    setStaffToDelete(member);
    setIsDeleteOpen(true);
  };

  const handleCloseDelete = () => {
    if (actionLoading) return;

    setIsDeleteOpen(false);
    setStaffToDelete(null);
  };

  const handleConfirmDelete = async () => {
    if (!staffToDelete) return;

    try {
      setActionLoading(true);
      setError("");

      await deleteStaff(staffToDelete.id);

      setStaff((current) =>
        current.filter(
          (member) =>
            member.id !== staffToDelete.id
        )
      );

      setIsDeleteOpen(false);
      setStaffToDelete(null);
    } catch (error) {
      console.error("Delete staff error:", error);

      setError(
        error.response?.data?.message ||
          "Failed to delete staff."
      );
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="admin-staff-page">
      <div className="admin-staff-header">
        <div>
          <h1>Staff Management</h1>
          <p>Manage Rice Rush staff accounts.</p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
        >
          + Add Staff
        </button>
      </div>

      {error && (
        <div className="staff-error">
          {error}
        </div>
      )}

      {loading ? (
        <div className="staff-empty">
          <p>Loading staff...</p>
        </div>
      ) : staff.length === 0 ? (
        <div className="staff-empty">
          <h3>No staff members</h3>

          <p>
            Create a staff account to get started.
          </p>
        </div>
      ) : (
        <div className="staff-table-wrapper">
          <table className="staff-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {staff.map((member) => (
                <tr key={member.id}>
                  <td>{member.name}</td>

                  <td>{member.email}</td>

                  <td>{member.role}</td>

                  <td>
                    <div className="staff-actions">
                      <button
                        type="button"
                        onClick={() =>
                          handleEditStaff(member)
                        }
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleOpenDelete(member)
                        }
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <StaffFormModal
        isOpen={isModalOpen}
        staff={selectedStaff}
        onClose={handleCloseModal}
        onSubmit={handleSubmitStaff}
        loading={actionLoading}
      />

      <DeleteStaffModal
        isOpen={isDeleteOpen}
        staff={staffToDelete}
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
        loading={actionLoading}
      />
    </div>
  );
};

export default AdminStaff;