/**
 * AlertMessage.jsx
 * Componente reutilizable de alerta visual
 * Sustituye alert() nativo, con soporte de Bootstrap 5
 * Props:
 *  - type: "success" | "danger" | "warning" | "info"
 *  - message: string (contenido de la alerta)
 *  - onClose: función opcional al cerrar
 *  - autoHide: número de milisegundos para desaparecer automáticamente (opcional)
 */

import { useEffect, useState } from "react";

export default function AlertMessage({ type = "info", message = "", onClose, autoHide }) {
  const [visible, setVisible] = useState(true);

  // Auto-hide después de cierto tiempo
  useEffect(() => {
    if (autoHide && visible) {
      const timer = setTimeout(() => {
        setVisible(false);
        onClose && onClose();
      }, autoHide);

      return () => clearTimeout(timer);
    }
  }, [autoHide, visible, onClose]);

  if (!visible) return null;

  return (
    <div
      className={`alert alert-${type} alert-dismissible fade show`}
      role="alert"
    >
      {message}
      {onClose && (
        <button
          type="button"
          className="btn-close"
          aria-label="Close"
          onClick={() => { setVisible(false); onClose(); }}
        />
      )}
    </div>
  );
}
