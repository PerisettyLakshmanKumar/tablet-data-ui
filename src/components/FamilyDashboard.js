import React, { useEffect, useState } from "react";
import { getAllMedicines } from "../services/medicineService";
import MedicineList from "./MedicineList";
import { useNavigate } from "react-router-dom";

export default function FamilyDashboard() {
  const [medicines, setMedicines] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredMedicines, setFilteredMedicines] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getAllMedicines().then((res) => {
      setMedicines(res.data);
      setFilteredMedicines(res.data);
    });
  }, []);

  useEffect(() => {
    const filtered = medicines.filter((m) =>
      (m.tabletName || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (m.diseaseTreated || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (m.patientName || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (m.doctorName || "").toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredMedicines(filtered);
  }, [searchTerm, medicines]);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>Family Dashboard 🏠</h2>
        <button className="logout-btn" onClick={logout}>Logout</button>
      </div>

      <div style={{ marginTop: "15px" }}>
        <input
          type="text"
          placeholder="Search by tablet, disease, patient, doctor..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
        />
      </div>

      <MedicineList medicines={filteredMedicines} role="FAMILY" />
    </div>
  );
}
