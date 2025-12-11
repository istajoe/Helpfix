// src/components/Navbar.tsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/navbarMember.css";
import { UserData } from "../api";

interface NavbarProps {
  user: UserData;
}

const Navbar: React.FC<NavbarProps> = ({ user }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar1">
      <div className="navbar1-logo">
        <Link to="/">HelpFix</Link>
      </div>
      <ul className="navbar1-links">
        <li>
          <Link to="/dashboard">Home</Link>
        </li>
        <li>
          <Link to="/dashboard/jobs">My Jobs</Link>
        </li>
        {user.role !== "vendor" && (
          <li>
            <Link to="/dashboard/become-vendor">Become a Vendor</Link>
          </li>
        )}
        <li>
          <Link to="/dashboard/profile">Profile</Link>
        </li>
        <li>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
