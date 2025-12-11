// src/pages/vendor/VendorForm.tsx
import React, { useState, useEffect } from "react";
import { vendorApi, VendorData } from "../../api";
import "../../styles/vendor.css";


interface VendorFormProps {
  vendorToEdit?: VendorData; // optional for editing
  onSave?: () => void;       // callback after save
}

const VendorForm: React.FC<VendorFormProps> = ({ vendorToEdit, onSave }) => {
  const [formData, setFormData] = useState<VendorData>({
    id: "",
    name: "",
    service: "",
    phone: "",
    location: "",
    rating: 0,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (vendorToEdit) {
      setFormData(vendorToEdit);
    } else {
      setFormData({ id: "", name: "", service: "", phone: "", location: "", rating: 0 });
    }
  }, [vendorToEdit]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: name === "rating" ? Number(value) : value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (vendorToEdit?.id) {
        await vendorApi.updateVendor(vendorToEdit.id, formData);
        setSuccess("Vendor updated successfully!");
      } else {
        await vendorApi.createVendor(formData);
        setSuccess("Vendor created successfully!");
        setFormData({ id: "", name: "", service: "", phone: "", location: "", rating: 0 });
      }
      onSave?.();
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to save vendor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="vendor-form">
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}

      <label>Name</label>
      <input name="name" value={formData.name} onChange={handleChange} required />

      <label>Service</label>
      <input name="service" value={formData.service} onChange={handleChange} required />

      <label>Phone</label>
      <input name="phone" value={formData.phone} onChange={handleChange} />

      <label>Location</label>
      <input name="location" value={formData.location} onChange={handleChange} />

      <label>Rating</label>
      <input
        name="rating"
        type="number"
        value={formData.rating}
        onChange={handleChange}
        min={0}
        max={5}
      />

      <button type="submit" disabled={loading}>
        {loading ? "Saving..." : vendorToEdit ? "Update Vendor" : "Add Vendor"}
      </button>
    </form>
  );
};

export default VendorForm;
