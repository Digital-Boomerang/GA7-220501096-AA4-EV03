/**
 * Hook: useAuth
 * Maneja autenticación, sesión y usuario actual
 */

import { useState } from "react";
import authService from "../services/auth.service";

function useAuth() {
  const [user, setUser] = useState(authService.getCurrentUser());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = async (credentials) => {
    setLoading(true);
    setError(null);
    try {
      const data = await authService.login(credentials);
      setUser(data.user);
      return data;
    } catch (err) {
      setError(err.message || "Error de autenticación");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const registerAdmin = async (dataForm) => {
    setLoading(true);
    setError(null);
    try {
      return await authService.registerAdmin(dataForm);
    } catch (err) {
      setError(err.message || "Error registrando administrador");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const recoverPassword = async (email) => {
    setLoading(true);
    setError(null);
    try {
      return await authService.recoverPassword(email);
    } catch (err) {
      setError(err.message || "Error enviando recuperación");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    user,
    loading,
    error,
    login,
    logout,
    registerAdmin,
    recoverPassword
  };
}

export default useAuth;
