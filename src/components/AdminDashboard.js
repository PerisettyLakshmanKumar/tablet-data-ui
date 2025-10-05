import React, { useEffect, useState } from "react";
import {
  getAllMedicines,
  addMedicine,
  updateMedicine,
  deleteMedicine,
} from "../services/medicineService";
import MedicineForm from "./MedicineForm";
import MedicineList from "./MedicineList";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [medicines, setMedicines] = useState([]);
  const [filteredMedicines, setFilteredMedicines] = useState([]);
  const [editingMedicine, setEditingMedicine] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const fetchData = async () => {
    const res = await getAllMedicines();
    setMedicines(res.data);
    setFilteredMedicines(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Filter medicines on search
  useEffect(() => {
    const filtered = medicines.filter((m) =>
      (m.tabletName || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      (m.diseaseTreated || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      (m.patientName || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      (m.doctorName || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
    setFilteredMedicines(filtered);
  }, [searchTerm, medicines]);

  const handleAddOrUpdate = async (data) => {
    if (editingMedicine) {
      await updateMedicine(editingMedicine.id, data);
    } else {
      await addMedicine(data);
    }
    setEditingMedicine(null);
    fetchData();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this medicine?")) {
      await deleteMedicine(id);
      fetchData();
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>Admin Dashboard 🧑‍⚕️</h2>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>

      {/* Search Bar */}
      <div style={{ marginTop: "15px" }}>
        <input
          type="text"
          placeholder="Search by tablet, disease, patient, doctor..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />
      </div>

      <MedicineForm
        onSubmit={handleAddOrUpdate}
        editingMedicine={editingMedicine}
        onCancel={() => setEditingMedicine(null)}
      />

      <MedicineList
        medicines={filteredMedicines}
        role="ADMIN"
        onEdit={setEditingMedicine}
        onDelete={handleDelete}
      />
    </div>
  );
}
