/**
 * Componente: AppointmentForm
 * Formulario para agendar una cita de revisión técnico-mecánica
 * Maneja estado, validaciones y envío de datos
 */

import InputField from "../../components/ui/InputField.jsx";
import Button from "../../components/ui/Button.jsx";
import useForm from "../../hooks/useForm.js";

function AppointmentForm() {
  const initialValues = {
    nombre: "",
    placa: "",
    fecha: "",
    hora: "",
  };

  const validate = (values) => {
    const errors = {};

    if (!values.nombre.trim()) {
      errors.nombre = "El nombre es obligatorio";
    }

    if (!values.placa.trim()) {
      errors.placa = "La placa es obligatoria";
    }

    if (!values.fecha) {
      errors.fecha = "La fecha es obligatoria";
    }

    if (!values.hora) {
      errors.hora = "La hora es obligatoria";
    }

    return errors;
  };

  const { values, errors, handleChange, handleSubmit, resetForm } =
    useForm(initialValues, validate);

  const onSubmit = (data) => {
    console.log("Cita registrada:", data);
    alert("Cita agendada correctamente");
    resetForm();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card p-4 shadow-sm">
      <InputField
        label="Nombre del propietario"
        name="nombre"
        value={values.nombre}
        onChange={handleChange}
        error={errors.nombre}
        required
      />

      <InputField
        label="Placa del vehículo"
        name="placa"
        value={values.placa}
        onChange={handleChange}
        error={errors.placa}
        required
      />

      <InputField
        label="Fecha"
        type="date"
        name="fecha"
        value={values.fecha}
        onChange={handleChange}
        error={errors.fecha}
        required
      />

      <InputField
        label="Hora"
        type="time"
        name="hora"
        value={values.hora}
        onChange={handleChange}
        error={errors.hora}
        required
      />

      <div className="mt-3">
        <Button type="submit">Agendar cita</Button>
      </div>
    </form>
  );
}

export default AppointmentForm;
