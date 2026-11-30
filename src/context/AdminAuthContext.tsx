import React, { createContext, useContext, useState, useEffect } from 'react';
import { AdminUser, AdminRole, AdminPermission } from '../types/admin';
import { adminStorage } from '../services/adminStorageService';

interface AdminAuthContextType {
  admin: AdminUser;
  isAuthenticated: boolean;
  login: (emailOrPhone: string, password?: string) => boolean;
  logout: () => void;
  switchRole: (role: AdminRole) => void;
  hasPermission: (permission: AdminPermission) => boolean;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

export const AdminAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [admin, setAdmin] = useState<AdminUser>(() => adminStorage.getCurrentAdmin());
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('ev_admin_auth_active') === 'true' || true; // Default authenticated as Super Admin
  });

  useEffect(() => {
    return adminStorage.subscribe(() => {
      setAdmin(adminStorage.getCurrentAdmin());
    });
  }, []);

  const login = (emailOrPhone: string, _password?: string): boolean => {
    if (!emailOrPhone.trim()) return false;
    const current = adminStorage.getCurrentAdmin();
    const updated = {
      ...current,
      email: emailOrPhone.includes('@') ? emailOrPhone : current.email,
      lastLogin: new Date().toISOString()
    };
    adminStorage.setCurrentAdmin(updated);
    setIsAuthenticated(true);
    localStorage.setItem('ev_admin_auth_active', 'true');
    return true;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('ev_admin_auth_active');
    adminStorage.addAuditLog('LOGOUT', 'AUTHENTICATION', admin.id, `${admin.name} logged out.`);
  };

  const switchRole = (role: AdminRole) => {
    const updated = adminStorage.switchRole(role);
    setAdmin(updated);
  };

  const hasPermission = (permission: AdminPermission): boolean => {
    if (admin.role === 'SUPER_ADMIN') return true;
    return admin.permissions.includes(permission);
  };

  return (
    <AdminAuthContext.Provider
      value={{
        admin,
        isAuthenticated,
        login,
        logout,
        switchRole,
        hasPermission
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error('useAdminAuth must be used within AdminAuthProvider');
  return ctx;
};
