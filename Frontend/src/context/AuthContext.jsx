import { createContext, useState, useEffect, useContext, useCallback } from 'react';
import api, { getErrorMessage } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true); // true while we verify a saved token

  const saveSession = (data) => {
    const { token, ...userData } = data;
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
    return userData;
  };

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  }, []);

  // When the app opens, check if a saved token is still valid
  useEffect(() => {
    const verifySession = async () => {
      if (!localStorage.getItem('token')) {
        setInitializing(false);
        return;
      }
      try {
        const response = await api.get('/auth/me');
        setUser(response.data.data);
        localStorage.setItem('user', JSON.stringify(response.data.data));
      } catch (error) {
        logout();
      } finally {
        setInitializing(false);
      }
    };
    verifySession();
  }, [logout]);

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      return { success: true, user: saveSession(response.data.data) };
    } catch (error) {
      return { success: false, message: getErrorMessage(error, 'Login failed') };
    }
  };

  const register = async (name, email, password) => {
    try {
      const response = await api.post('/auth/register', { name, email, password });
      return { success: true, user: saveSession(response.data.data) };
    } catch (error) {
      return { success: false, message: getErrorMessage(error, 'Registration failed') };
    }
  };

  // Used by the profile page after the user edits their details
  const updateUser = (data) => {
    setUser(data);
    localStorage.setItem('user', JSON.stringify(data));
  };

  return (
    <AuthContext.Provider value={{ user, initializing, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside an AuthProvider');
  return context;
};
