// src/pages/vendor/VendorList.tsx
import React, { useEffect, useState } from "react";
import { vendorApi, VendorData } from "../../api";
import VendorForm from "./vendorForm";
import Navbar from "../../components/navbar";
import "../../styles/vendor.css";

const VendorList: React.FC = () => {
  const [vendors, setVendors] = useState<VendorData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [editVendor, setEditVendor] = useState<VendorData | null>(null);

  const fetchVendors = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await vendorApi.getAllVendors();
      setVendors(data);
    } catch {
      setError("Failed to fetch vendors.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVendors();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this vendor?")) return;
    try {
      await vendorApi.deleteVendor(id);
      setVendors((prev) => prev.filter((v) => v.id !== id));
    } catch {
      alert("Failed to delete vendor.");
    }
  };

  return (
    <>
      {" "}
      <Navbar />
      <div className="vendor-list-container">
        <h2>Vendors</h2>

        <VendorForm
          vendorToEdit={editVendor ?? undefined}
          onSave={fetchVendors}
        />

        {loading && <p>Loading vendors...</p>}
        {error && <p className="error">{error}</p>}

        <ul className="vendor-list">
          {vendors.map((v) => (
            <li key={v.id}>
              <strong>{v.name}</strong> – {v.service} – {v.phone} – {v.location}{" "}
              – Rating: {v.rating}
              <button onClick={() => setEditVendor(v)}>Edit</button>
              <button onClick={() => handleDelete(v.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default VendorList;
