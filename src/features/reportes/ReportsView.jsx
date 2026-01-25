/**
 * Vista principal de Reportes
 */

import { useEffect, useState } from "react";
import useReports from "../../hooks/useReports";
import Filters from "./Filters";
import ReportTable from "./ReportTable";
import ExportButtons from "./ExportButtons";

function ReportsView() {
  const { reports, loading, fetchReports } = useReports();
  const [filters, setFilters] = useState({});

  useEffect(() => {
    fetchReports(filters);
  }, [filters]);

  return (
    <div>
      <h1>Reportes del Sistema</h1>

      <Filters onFilterChange={setFilters} />

      <ExportButtons filters={filters} />

      {loading ? (
        <p>Cargando reportes...</p>
      ) : (
        <ReportTable reports={reports} />
      )}
    </div>
  );
}

export default ReportsView;
