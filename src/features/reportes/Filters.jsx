/**
 * Componente: Filters
 * Filtros de búsqueda de reportes
 */

import { useState } from "react";

function Filters({ onFilterChange }) {
  const [form, setForm] = useState({
    startDate: "",
    endDate: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleApply = () => {
    onFilterChange(form);
  };

  return (
    <div className="admin-form" style={{ marginBottom: "20px" }}>
      <h2>Filtros</h2>

      <div className="admin-form-group">
        <label>Fecha inicial</label>
        <input
          type="date"
          name="startDate"
          value={form.startDate}
          onChange={handleChange}
        />
      </div>

      <div className="admin-form-group">
        <label>Fecha final</label>
        <input
          type="date"
          name="endDate"
          value={form.endDate}
          onChange={handleChange}
        />
      </div>

      <button className="btn-admin btn-success" onClick={handleApply}>
        Aplicar filtros
      </button>
    </div>
  );
}

export default Filters;
