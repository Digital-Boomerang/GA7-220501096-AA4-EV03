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

  // === Valores iniciales (AMPLIADOS, no modificados) ===
  const initialValues = {
    nombre: "",
    apellido1: "",
    apellido2: "",
    placa: "",
    fecha: "",
    hora: "",
    fechaVencimiento: "",
    documento: "",
    telefono: "",
    correo: ""
  };

  // === Validaciones profesionales ===
  const validate = (values) => {
    const errors = {};

    /* Nombre */
    if (!values.nombre.trim()) {
      errors.nombre = "El nombre es obligatorio";
    } else if (values.nombre.trim().length < 3) {
      errors.nombre = "El nombre debe tener al menos 3 caracteres";
    }

    /* Primer apellido */
    if (!values.apellido1.trim()) {
      errors.apellido1 = "El primer apellido es obligatorio";
    }

    /* Placa */
    if (!values.placa.trim()) {
      errors.placa = "La placa es obligatoria";
    } else if (!/^[A-Za-z]{3}[0-9]{2}[A-Za-z]$/.test(values.placa)) {
      errors.placa = "Formato inválido. Ejemplo: ABC12D";
    }

    /* Fecha */
    if (!values.fecha) {
      errors.fecha = "Debe seleccionar una fecha";
    }

    /* Hora */
    if (!values.hora) {
      errors.hora = "Debe seleccionar una hora";
    } else if (values.hora < "06:00" || values.hora > "18:00") {
      errors.hora = "Horario permitido: 06:00 a.m. a 06:00 p.m.";
    }

    /* Fecha vencimiento */
    if (!values.fechaVencimiento) {
      errors.fechaVencimiento = "Este campo es obligatorio";
    }

    /* Documento */
    if (!values.documento.trim()) {
      errors.documento = "El documento es obligatorio";
    } else if (!/^[0-9]+$/.test(values.documento)) {
      errors.documento = "El documento solo debe contener números";
    }

    /* Teléfono */
    if (!values.telefono.trim()) {
      errors.telefono = "El teléfono es obligatorio";
    } else if (!/^[0-9]{7,10}$/.test(values.telefono)) {
      errors.telefono = "Ingrese un teléfono válido (7 a 10 dígitos)";
    }

    /* Correo (opcional) */
    if (
      values.correo &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.correo)
    ) {
      errors.correo = "Correo electrónico inválido";
    }

    return errors;
  };

  const {
    values,
    errors,
    handleChange,
    handleSubmit,
    resetForm
  } = useForm(initialValues, validate);

  const onSubmit = async (data) => {
    await createAppointment(data);
    setSuccess("Cita agendada correctamente. Pronto será confirmada.");
    resetForm();
  };

  return (
    <div className="d-flex justify-content-center">
      <div style={{ maxWidth: "820px", width: "100%" }}>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="card p-4 shadow-sm bg-light"
        >

          {success && <AlertMessage type="success" message={success} />}

          {/* Datos del vehículo y cita */}
          <InputField
            label="Fecha solicitada de la cita"
            type="date"
            name="fecha"
            value={values.fecha}
            onChange={handleChange}
            error={errors.fecha}
          />

          <InputField
            label="Hora solicitada de la cita"
            type="time"
            name="hora"
            value={values.hora}
            onChange={handleChange}
            error={errors.hora}
          />

          <InputField
            label="Fecha de vencimiento de la revisión"
            type="date"
            name="fechaVencimiento"
            value={values.fechaVencimiento}
            onChange={handleChange}
            error={errors.fechaVencimiento}
          />

          <InputField
            label="Placa del vehículo"
            name="placa"
            value={values.placa}
            onChange={handleChange}
            error={errors.placa}
          />

          {/* Datos del propietario */}
          <InputField
            label="Nombre del propietario"
            name="nombre"
            value={values.nombre}
            onChange={handleChange}
            error={errors.nombre}
          />

          <InputField
            label="Primer apellido"
            name="apellido1"
            value={values.apellido1}
            onChange={handleChange}
            error={errors.apellido1}
          />

          <InputField
            label="Segundo apellido (opcional)"
            name="apellido2"
            value={values.apellido2}
            onChange={handleChange}
          />

          <InputField
            label="Documento"
            name="documento"
            value={values.documento}
            onChange={handleChange}
            error={errors.documento}
          />

          <InputField
            label="Teléfono"
            name="telefono"
            value={values.telefono}
            onChange={handleChange}
            error={errors.telefono}
          />

          <InputField
            label="Correo electrónico"
            type="email"
            name="correo"
            value={values.correo}
            onChange={handleChange}
            error={errors.correo}
          />

          <div className="mt-4 text-center">
            <Button
              type="submit"
              className="btn btn-warning px-5 py-3 fw-bold fs-5 shadow-lg rounded-pill"
            >
              Agendar cita
            </Button>
          </div>

        </form>

        {/* Información adicional */}
        <div className="mt-4">
          <p className="fst-italic">
            <strong>Importante:</strong> Nuestro equipo confirmará tu cita lo antes posible.
          </p>
          <ul className="mb-0">
            <li>Agenda con anticipación para asegurar disponibilidad</li>
            <li>Verifica que tus datos estén correctos</li>
          </ul>
        </div>

      </div>
    </div>
  );
}

export default AppointmentForm;
