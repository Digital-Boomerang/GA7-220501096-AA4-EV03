/**
 * Botones de exportación de reportes
 */

import useReports from "../../hooks/useReports";

function ExportButtons({ filters }) {
  const { exportReport } = useReports();

  const handleExport = async (type) => {
    await exportReport(type, filters);
    alert("Reporte exportado correctamente");
  };

  return (
    <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
      <button
        className="btn-admin btn-success"
        onClick={() => handleExport("pdf")}
      >
        Exportar PDF
      </button>

      <button
        className="btn-admin btn-edit"
        onClick={() => handleExport("excel")}
      >
        Exportar Excel
      </button>
    </div>
  );
}

export default ExportButtons;
