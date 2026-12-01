import { Link } from "react-router-dom";

import {
  FiInstagram,
  FiFacebook,
  FiMail,
  FiPhone,
  FiMapPin,
} from "react-icons/fi";

import {CookingPot} from "lucide-react";

import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">
          <div className="footer-logo">
            <span className="footer-logo-icon"><CookingPot size={24}/></span>
            <h2>Rice Rush</h2>
          </div>

          <p>
            Fresh, delicious fried rice made with quality ingredients
            and delivered straight to your door.
          </p>

          <div className="social-links">
            <a href="#facebook">
              <FiFacebook />
            </a>

            <a href="#instagram">
              <FiInstagram />
            </a>
          </div>
          
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <div className="footer-column">
          <h3>Contact Us</h3>

          <div className="contact-item">
            <FiPhone />
            <span>+94 77 123 4567</span>
          </div>

          <div className="contact-item">
            <FiMail />
            <span>hello@ricerush.com</span>
          </div>

          <div className="contact-item">
            <FiMapPin />
            <span>Colombo, Sri Lanka</span>
          </div>
        </div>

        <div className="footer-column">
          <h3>Opening Hours</h3>

          <p>Monday - Friday</p>
          <strong>10:00 AM - 10:00 PM</strong>

          <p>Saturday - Sunday</p>
          <strong>11:00 AM - 11:00 PM</strong>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Rice Rush. All rights reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;