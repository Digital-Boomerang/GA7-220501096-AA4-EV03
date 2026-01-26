/**
 * Hook: useForm
 * Maneja estado, cambios y validaciones de formularios
 * ✔ Sin loops
 * ✔ Sin renders infinitos
 */

import { useState } from "react";

function useForm(initialValues, validate) {
  const [values, setValues] = useState(() => initialValues);
  const [errors, setErrors] = useState({});

  // Manejo de cambios
  const handleChange = (e) => {
    const { name, value } = e.target;

    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Envío del formulario
  const handleSubmit = (onSubmit) => (e) => {
    e.preventDefault();

    const validationErrors = validate ? validate(values) : {};
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      onSubmit(values);
    }
  };

  // Reset manual (cuando tú lo decidas)
  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
  };

  return {
    values,
    errors,
    handleChange,
    handleSubmit,
    resetForm,
  };
}

export default useForm;
