/**
 * Componente UI: Button.jsx
 * Componente reutilizable Button
 * Unifica el estilo de botones
 */


function Button({
  children,
  type = "button",
  className = "",
  disabled = false
}) {
  return (
    <button
      type={type}
      className={className}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;
