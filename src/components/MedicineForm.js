import React, { useState, useEffect } from "react";
export default function MedicineForm({ onSubmit, editingMedicine, onCancel }) {
  const [form, setForm] = useState({
    tabletName: "",
    diseaseTreated: "",
    dosage: "",
    sideEffects: "",
    patientName: "",
    doctorName: "",
  });

  useEffect(() => {
    if (editingMedicine) setForm(editingMedicine);
  }, [editingMedicine]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({
      tabletName: "",
      diseaseTreated: "",
      dosage: "",
      sideEffects: "",
      patientName: "",
      doctorName: "",
    });
  };

  return (
    <form className="medicine-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        {Object.keys(form).map((key) => (
          <div key={key} style={{ display: "flex", flexDirection: "column" }}>
            <label style={{ marginBottom: "3px", fontWeight: "bold" }}>
              {key.replace(/([A-Z])/g, " $1")}
            </label>
            <input
              name={key}
              value={form[key] || ""}
              onChange={handleChange}
              placeholder={key.replace(/([A-Z])/g, " $1")}
            />
          </div>
        ))}
      </div>
      <div className="form-buttons">
        <button type="submit" className="save-btn">
          {editingMedicine ? "Update" : "Add"} Medicine
        </button>
        {editingMedicine && (
          <button type="button" className="cancel-btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
