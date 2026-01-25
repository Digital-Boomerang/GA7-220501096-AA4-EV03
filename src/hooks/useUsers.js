/**
 * Hook: useUsers
 * Maneja usuarios del panel administrativo
 */

import { useState, useEffect } from "react";
import usersService from "../services/users.service";

function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await usersService.getAll();
      setUsers(data);
    } catch (err) {
      setError("Error cargando usuarios");
    } finally {
      setLoading(false);
    }
  };

  const updateUser = async (id, userData) => {
    try {
      const updated = await usersService.update(id, userData);
      setUsers(users.map((u) => (u.id === id ? updated : u)));
      return updated;
    } catch (err) {
      throw new Error("Error actualizando usuario");
    }
  };

  const deleteUser = async (id) => {
    try {
      await usersService.remove(id);
      setUsers(users.filter((u) => u.id !== id));
    } catch (err) {
      throw new Error("Error eliminando usuario");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return {
    users,
    loading,
    error,
    fetchUsers,
    updateUser,
    deleteUser
  };
}

export default useUsers;
