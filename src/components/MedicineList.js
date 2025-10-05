import React from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function MedicineList({ medicines, role, onEdit, onDelete }) {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Tablet Name</th>
            <th>Disease Treated</th>
            <th>Dosage</th>
            <th>Side Effects</th>
            {role !== "USER" && <th>Patient Name</th>}
            {role !== "USER" && <th>Doctor Name</th>}
            <th>Uploaded At</th>
            {role === "ADMIN" && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {medicines.map((m) => (
            <tr key={m.id}>
              <td>{m.tabletName}</td>
              <td>{m.diseaseTreated}</td>
              <td>{m.dosage}</td>
              <td>{m.sideEffects}</td>
              {role !== "USER" && <td>{m.patientName}</td>}
              {role !== "USER" && <td>{m.doctorName}</td>}
              <td>{m.uploadedAt ? new Date(m.uploadedAt).toLocaleString() : "--"}</td>
              {role === "ADMIN" && (
                <td style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
                  <FaEdit
                    style={{ cursor: "pointer", color: "#4caf50" }}
                    onClick={() => onEdit(m)}
                    title="Edit"
                  />
                  <FaTrash
                    style={{ cursor: "pointer", color: "#f44336" }}
                    onClick={() => onDelete(m.id)}
                    title="Delete"
                  />
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
