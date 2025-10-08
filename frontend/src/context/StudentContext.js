import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../services/api';

const StudentContext = createContext();

export const useStudent = () => {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudent must be used within a StudentProvider');
  }
  return context;
};

export const StudentProvider = ({ children }) => {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    if (token) {
      getCurrentStudent();
    } else {
      setLoading(false);
    }
  }, [token]);

  const getCurrentStudent = async () => {
    try {
      const response = await authAPI.getMe();
      setStudent(response.data.data);
    } catch (error) {
      console.error('Error getting current student:', error);
      logout();
    } finally {
      setLoading(false);
    }
  };

  const login = (studentData, authToken) => {
    setStudent(studentData);
    setToken(authToken);
    localStorage.setItem('token', authToken);
  };

  const logout = () => {
    setStudent(null);
    setToken(null);
    localStorage.removeItem('token');
  };

  const value = {
    student,
    token,
    loading,
    login,
    logout
  };

  return (
    <StudentContext.Provider value={value}>
      {children}
    </StudentContext.Provider>
  );
};