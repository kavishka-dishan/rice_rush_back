import { useEffect, useState } from "react";
import { getContactMessages } from "../../services/contactService";
import "../../styles/adminContacts.css";

const AdminContacts = () => {
    
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadContacts = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getContactMessages();

        setContacts(data);
      } catch (error) {
        console.error("Load contacts error:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load contact messages."
        );
      } finally {
        setLoading(false);
      }
    };

    loadContacts();
  }, []);

  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  return (
    <div className="admin-contacts-page">

      <div className="admin-contacts-header">
        <div>
          <h1>Contact Messages</h1>

          <p>
            View messages sent by Rice Rush customers.
          </p>
        </div>
      </div>

      {error && (
        <div className="contacts-error">
          {error}
        </div>
      )}

      {loading ? (
        <div className="contacts-empty">
          <p>Loading messages...</p>
        </div>
      ) : contacts.length === 0 ? (
        <div className="contacts-empty">
          <h3>No messages yet</h3>

          <p>
            Customer contact messages will appear here.
          </p>
        </div>
      ) : (
        <div className="contacts-table-wrapper">

          <table className="contacts-table">

            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Subject</th>
                <th>Message</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>

              {contacts.map((contact) => (
                <tr key={contact._id}>

                  <td>
                    <strong>
                      {contact.name}
                    </strong>
                  </td>

                  <td>
                    {contact.email}
                  </td>

                  <td>
                    {contact.phone || "-"}
                  </td>

                  <td>
                    {contact.subject}
                  </td>

                  <td className="contact-message">
                    {contact.message}
                  </td>

                  <td>
                    {formatDate(contact.createdAt)}
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>
      )}

    </div>
  );
};

export default AdminContacts;