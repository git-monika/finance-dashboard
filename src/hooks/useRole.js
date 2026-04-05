/**
 * useRole Hook
 * Custom hook for role-based access control
 */
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

export const useRole = () => {
  const { state } = useContext(AppContext);

  const hasRole = (role) => {
    return state.user?.role === role;
  };

  const hasPermission = (permission) => {
    const rolePermissions = {
      admin: ['read', 'write', 'delete'],
      user: ['read'],
      guest: [],
    };
    return rolePermissions[state.user?.role]?.includes(permission) || false;
  };

  return {
    role: state.user?.role,
    hasRole,
    hasPermission,
  };
};

export default useRole;
