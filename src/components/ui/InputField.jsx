/**
 * Componente UI: InputField
 * Campo de formulario reutilizable con:
 * - Label
 * - Input controlado
 * - Manejo de errores
 *
 * Cumple estándares de accesibilidad y clean code
 */

function InputField({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  error,
  required = false,
}) {
  const inputId = `input-${name}`;

  return (
    <div className="mb-3">
      {/* Etiqueta del campo */}
      <label htmlFor={inputId} className="form-label">
        {label}
      </label>

      {/* Input */}
      <input
        id={inputId}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`form-control ${error ? "is-invalid" : ""}`}
      />

      {/* Mensaje de error */}
      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  );
}

export default InputField;
