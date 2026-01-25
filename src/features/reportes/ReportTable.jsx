/**
 * Tabla de Reportes
 */

import DataTable from "../../components/tables/DataTable";

function ReportTable({ reports }) {
  const columns = [
    { header: "Fecha", accessor: "date" },
    { header: "Total Citas", accessor: "appointments" },
    { header: "Ingresos ($)", accessor: "income" },
   
  ];

  return <DataTable columns={columns} data={reports} />;
}

export default ReportTable;
