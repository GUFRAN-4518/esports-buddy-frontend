import { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    
    setUser(data); 
    localStorage.setItem('user', JSON.stringify(data)); 
  };

  const register = async (formData) => {
    await api.post('/auth/register', formData);
  };

  const verify = async (email, code) => {
    const { data } = await api.post('/auth/verify', { email, code });
    setUser(data);
    localStorage.setItem('user', JSON.stringify(data));
  };

  const updateUserState = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch (err) {
      console.error(err);
    } finally {
      setUser(null);
      localStorage.removeItem('user');
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, verify, updateUserState }}>
      {children}
    </AuthContext.Provider>
  );
};