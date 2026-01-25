/**
 * Componente: TableActions
 * Botones estándar de acción para tablas
 */

function TableActions({ onEdit, onDelete }) {
  return (
    <div style={{ display: "flex", gap: "6px" }}>
      <button className="btn-admin btn-edit" onClick={onEdit}>
        Editar
      </button>
      <button className="btn-admin btn-delete" onClick={onDelete}>
        Eliminar
      </button>
    </div>
  );
}

export default TableActions;
