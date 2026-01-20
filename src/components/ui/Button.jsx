/**
 * Componente UI: Button
 * Botón reutilizable del sistema
 * Soporta:
 * - type (submit, button)
 * - texto dinámico
 * - estado deshabilitado
 */

function Button({
  text,
  type = "button",
  onClick,
  disabled = false
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="btn btn-primary"
    >
      {text}
    </button>
  );
}

export default Button;
