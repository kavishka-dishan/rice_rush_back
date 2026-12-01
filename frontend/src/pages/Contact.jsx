import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiClock,
} from "react-icons/fi";

import { sendContactMessage } from "../services/contactService";
import "../styles/Contact.css";
import { useState } from "react";

function Contact() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Form data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Submit function
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const data = await sendContactMessage(formData);

      alert(data.message);

      // Clear form
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact error:", error);

      setError(
        error.response?.data?.message ||
          "Failed to send message."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">

      {/* Hero */}
      <section className="contact-hero">
        <div className="contact-container">
          <span className="contact-tag">GET IN TOUCH</span>

          <h1>
            We'd Love To
            <span> Hear From You</span>
          </h1>

          <p>
            Have a question about your order or our food? Contact us and
            our team will be happy to help.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="contact-content">
        <div className="contact-container contact-grid">

          {/* Contact Info */}
          <div className="contact-info">

            <span className="contact-small-title">
              CONTACT US
            </span>

            <h2>Let's Talk</h2>

            <p>
              Whether you have a question, feedback, or need help with
              an order, feel free to contact us.
            </p>

            <div className="contact-info-list">

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <FiPhone />
                </div>

                <div>
                  <span>Phone</span>
                  <strong>+94 77 123 4567</strong>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <FiMail />
                </div>

                <div>
                  <span>Email</span>
                  <strong>info@ricerush.com</strong>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <FiMapPin />
                </div>

                <div>
                  <span>Address</span>
                  <strong>Colombo, Sri Lanka</strong>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <FiClock />
                </div>

                <div>
                  <span>Opening Hours</span>
                  <strong>10:00 AM - 10:00 PM</strong>
                </div>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-card">

            <h3>Send Us a Message</h3>

            {/* Error message */}
            {error && (
              <p className="error-message">
                {error}
              </p>
            )}

            <form onSubmit={handleSubmit}>

              <div className="contact-form-row">

                <div className="contact-form-group">
                  <label>Name</label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-form-group">
                  <label>Email</label>

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>

              <div className="contact-form-group">
                <label>Subject</label>

                <input
                  type="text"
                  name="subject"
                  placeholder="Enter subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-form-group">
                <label>Message</label>

                <textarea
                  name="message"
                  rows="5"
                  placeholder="Write your message..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" disabled={loading}>
                {loading ? "Sending..." : "Send Message"}
              </button>

            </form>

          </div>

        </div>
      </section>

    </div>
  );
}

export default Contact;