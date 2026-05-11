import { createContext, useState, useEffect, useCallback } from 'react';
import * as authService from '../services/auth.service';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Global Modal States
  const [isSignInModalOpen, setIsSignInModalOpen] = useState(false);
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);

  const openSignInModal = useCallback(() => {
    setIsSignUpModalOpen(false);
    setIsSignInModalOpen(true);
  }, []);

  const closeSignInModal = useCallback(() => {
    setIsSignInModalOpen(false);
  }, []);

  const openSignUpModal = useCallback(() => {
    setIsSignInModalOpen(false);
    setIsSignUpModalOpen(true);
  }, []);

  const closeSignUpModal = useCallback(() => {
    setIsSignUpModalOpen(false);
  }, []);

  // Check for existing session on mount
  useEffect(() => {
    const loadUser = () => {
      const currentUser = authService.getCurrentUser();
      setUser(currentUser);
      setLoading(false);
    };
    loadUser();
  }, []);

  const login = useCallback(async (email, password) => {
    const user = await authService.login(email, password);
    setUser(user);
    return user;
  }, []);

  const register = useCallback(async (name, email, password, role) => {
    const user = await authService.register(name, email, password, role);
    setUser(user);
    return user;
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
  }, []);

  const updateProfile = useCallback(async (data) => {
    const updated = await authService.updateProfile(data);
    setUser(updated);
    return updated;
  }, []);

  const value = {
    user,
    isLoggedIn: !!user,
    loading,
    login,
    register,
    logout,
    updateProfile,
    isSignInModalOpen,
    isSignUpModalOpen,
    openSignInModal,
    closeSignInModal,
    openSignUpModal,
    closeSignUpModal,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
