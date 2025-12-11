// src/components/BecomeVendor.tsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/welcomeBanner.css";

interface BecomeVendorProps {
  userId: string;
}

const BecomeVendor: React.FC<BecomeVendorProps> = ({ userId }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/dashboard/become-vendor");
  };

  return (
    <div className="become-vendor">
      <h3>Want to offer your services?</h3>
      <p>Join our vendors network and start earning today.</p>
      <button onClick={handleClick}>Become a Vendor</button>
    </div>
  );
};

export default BecomeVendor;
