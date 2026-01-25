import { useState, useEffect } from "react";
import { createAppointment, getAppointments, deleteAppointment } from "../services/appointment.service.js";

function useAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const data = await getAppointments(true); // true = mock
      setAppointments(data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const createNewAppointment = async (data) => {
    try {
      const newAppointment = await createAppointment(data, true); // mock
      setAppointments(prev => [...prev, newAppointment]);
      return newAppointment;
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const removeAppointment = async (id) => {
    try {
      await deleteAppointment(id, true); // mock
      setAppointments(prev => prev.filter(a => a.id !== id));
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  return { appointments, loading, error, fetchAppointments, createAppointment: createNewAppointment, deleteAppointment: removeAppointment };
}

export default useAppointments;
