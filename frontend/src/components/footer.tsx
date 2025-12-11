import React from "react";
import "../styles/footer.css";
//import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Company Info */}
        <div className="footer-section">
          <h2 className="footer-logo">HelpFix</h2>
          <p>Your trusted partner for home services—assembly, repairs, and cleaning done right.</p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: support@helpfix.com</p>
          <p>Phone: +1 (555) 123-4567</p>
          <p>Address: 123 Main St, City, Country</p>
        </div>

        {/* Social Media */}
        
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} HelpFix. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
