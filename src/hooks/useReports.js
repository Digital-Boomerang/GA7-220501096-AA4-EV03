/**
 * Hook: useReports
 * Maneja reportes y estadísticas
 */

import { useState } from "react";
import reportsService from "../services/reports.service";

function useReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchReports = async (filters = {}) => {
    setLoading(true);
    try {
      const data = await reportsService.getReports(filters);
      setReports(data);
    } catch (err) {
      setError("Error cargando reportes");
    } finally {
      setLoading(false);
    }
  };

  const exportReport = async (type, filters = {}) => {
    try {
      return await reportsService.export(type, filters);
    } catch (err) {
      throw new Error("Error exportando reporte");
    }
  };

  return {
    reports,
    loading,
    error,
    fetchReports,
    exportReport
  };
}

export default useReports;
