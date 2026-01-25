// src/services/reports.service.js
// ===================================================
// Servicio para reportes
// ===================================================
const API_BASE = "http://localhost:8080/api";

const reportsService = {
  // Traer datos según tipo
  getReports: async (filters = {}) => {
    const { tipo, fechaInicio, fechaFin } = filters;
    try {
      let url = "";
      if (tipo === "citas") url = `${API_BASE}/citas`;
      else if (tipo === "comentarios") url = `${API_BASE}/comentarios`;
      else if (tipo === "estadisticas") url = `${API_BASE}/citas`; // Para estadísticas derivadas

      const res = await fetch(url);
      if (!res.ok) throw new Error("Error al obtener datos");

      const data = await res.json();

      if (tipo === "citas") {
        return data.map(c => ({
          id: c.id,
          cliente: c.usuario ? `${c.usuario.nombre} ${c.usuario.apellido1 ?? ""}`.trim() : "N/A",
          fecha: c.fecha,
          hora: c.horario?.hora || "N/A",
          servicio: c.servicio?.nombre || "N/A",
        }));
      }

      if (tipo === "comentarios") {
        return data.map(c => ({
          id: c.id,
          nombre: c.nombre,
          correo: c.correo,
          mensaje: c.mensaje,
          fecha: c.fecha,
        }));
      }

      if (tipo === "estadisticas") {
        const hoy = new Date().toISOString().split("T")[0];
        return [
          {
            indicador: "Citas Hoy",
            valor: data.filter(c => c.fecha === hoy).length,
          },
          {
            indicador: "Citas Pendientes",
            valor: data.filter(c => c.estado === "pendiente").length,
          },
          {
            indicador: "Total Citas",
            valor: data.length,
          },
        ];
      }

      return [];
    } catch (err) {
      console.error(err);
      return [];
    }
  },

  // Exportar a Excel
  export: async (type, filters = {}) => {
    const rows = await reportsService.getReports(filters);

    if (!rows || rows.length === 0) throw new Error("No hay datos para exportar");

    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Reporte");

    const start = filters.fechaInicio || "";
    const end = filters.fechaFin || "";
    const rangeTag = start || end ? `_${start || "desde"}-a-${end || "hasta"}` : "_todo";

    const fileMap = {
      citas: "Reporte_Citas",
      comentarios: "Reporte_Comentarios",
      estadisticas: "Estadisticas_Generales",
    };

    const fileName = fileMap[type] + rangeTag + ".xlsx";

    XLSX.writeFile(wb, fileName);
    return fileName;
  },
};

export default reportsService;
