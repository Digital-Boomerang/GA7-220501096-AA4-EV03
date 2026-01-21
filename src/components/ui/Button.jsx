/**
 * Componente reutilizable Button
 * Unifica el estilo de botones
 */

function Button({ type = "button", children }) {
  return (
    <button type={type} className="btn btn-primary w-100">
      {children}
    </button>
  );
}

export default Button;
