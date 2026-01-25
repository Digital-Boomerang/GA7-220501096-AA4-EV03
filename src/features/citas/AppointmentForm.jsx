/**
 * Componente: AppointmentForm
 * Formulario para agendar una cita de revisión técnico-mecánica
 */

import { useState } from "react";
import InputField from "../../components/ui/InputField.jsx";
import Button from "../../components/ui/Button.jsx";
import AlertMessage from "../../components/feedback/AlertMessage.jsx";
import useForm from "../../hooks/useForm.js";
import useAppointments from "../../hooks/useAppointments.js";

function AppointmentForm() {
  const [success, setSuccess] = useState(null);
  const { createAppointment } = useAppointments();

  const initialValues = {
    nombre: "",
    placa: "",
    fecha: "",
    hora: ""
  };

  const validate = (values) => {
    const errors = {};

    if (!values.nombre.trim()) errors.nombre = "El nombre es obligatorio";
    if (!values.placa.trim()) errors.placa = "La placa es obligatoria";
    if (!values.fecha) errors.fecha = "La fecha es obligatoria";
    if (!values.hora) errors.hora = "La hora es obligatoria";

    return errors;
  };

  const { values, errors, handleChange, handleSubmit, resetForm } =
    useForm(initialValues, validate);

  const onSubmit = async (data) => {
    await createAppointment(data);
    setSuccess("Cita agendada correctamente");
    resetForm();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card p-4 shadow-sm">

      {success && <AlertMessage type="success" message={success} />}

      <InputField
        label="Nombre del propietario"
        name="nombre"
        value={values.nombre}
        onChange={handleChange}
        error={errors.nombre}
      />

      <InputField
        label="Placa del vehículo"
        name="placa"
        value={values.placa}
        onChange={handleChange}
        error={errors.placa}
      />

      <InputField
        label="Fecha"
        type="date"
        name="fecha"
        value={values.fecha}
        onChange={handleChange}
        error={errors.fecha}
      />

      <InputField
        label="Hora"
        type="time"
        name="hora"
        value={values.hora}
        onChange={handleChange}
        error={errors.hora}
      />

      <div className="mt-3">
        <Button type="submit">Agendar cita</Button>
      </div>
    </form>
  );
}

export default AppointmentForm;
