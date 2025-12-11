import { Link } from "react-router-dom";
import "../styles/navbar.css";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleBecomeVendor = () => {
    navigate("/vendors"); // routes to VendorList page
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">HelpFixs</div>

      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/services">Services</Link>
        </li>
        <li>
          <Link to="/how-it-works">How It Works</Link>
        </li>
        <li>
          <button onClick={handleBecomeVendor} className="become-vendor-btn">
            Become a Vendor
          </button>
        </li>
      </ul>

      <div className="nav-auth">
        <Link to="/login" className="nav-login">
          Login
        </Link>
        <Link to="/register" className="nav-register">
          Sign Up
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
