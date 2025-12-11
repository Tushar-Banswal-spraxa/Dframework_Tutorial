import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [userDetails, setUserDetails] = useState(null);
  const [menuDetails, setMenuDetails] = useState([]);
  const [permissions, setPermissions] = useState({});
  const [loading, setLoading] = useState(true);

  const setSession = (data) => {
    setUserDetails(data.userDetails);
    setMenuDetails(data.menuDetails || []);
    
    // Convert permissions array to object keyed by ModuleId for easier access
    const permissionsObj = {};
    if (Array.isArray(data.permissions)) {
      data.permissions.forEach(perm => {
        permissionsObj[perm.ModuleId] = {
          RoleModuleId: perm.RoleModuleId,
          RoleId: perm.RoleId,
          ModuleId: perm.ModuleId,
          Module: perm.Module,
          Permissions: perm.Permissions,
          Permission1: perm.Permission1,
          Permission2: perm.Permission2,
          Permission3: perm.Permission3,
          Permission4: perm.Permission4,
          Permission5: perm.Permission5,
          Permission6: perm.Permission6,
          Permission7: perm.Permission7,
          Permission8: perm.Permission8,
          Permission9: perm.Permission9,
          Permission10: perm.Permission10,
          IsDisplay: perm.IsDisplay
        };
      });
    }
    setPermissions(permissionsObj);
    
    // Store in localStorage
    localStorage.setItem('user', JSON.stringify(data.userDetails));
    localStorage.setItem('menuDetails', JSON.stringify(data.menuDetails));
    localStorage.setItem('permissions', JSON.stringify(permissionsObj));
  };

  const clearSession = () => {
    setUserDetails(null);
    setMenuDetails([]);
    setPermissions({});
    localStorage.removeItem('user');
    localStorage.removeItem('menuDetails');
    localStorage.removeItem('permissions');
  };

  const hasPermission = (moduleId, permissionNumber) => {
    if (!permissions[moduleId]) return false;
    const permKey = `Permission${permissionNumber}`;
    return permissions[moduleId][permKey] === true || permissions[moduleId][permKey] === 1;
  };

  useEffect(() => {
    // Load from localStorage on mount
    const storedUser = localStorage.getItem('user');
    const storedMenu = localStorage.getItem('menuDetails');
    const storedPermissions = localStorage.getItem('permissions');

    if (storedUser) {
      try {
        setUserDetails(JSON.parse(storedUser));
        setMenuDetails(JSON.parse(storedMenu || '[]'));
        setPermissions(JSON.parse(storedPermissions || '{}'));
      } catch (error) {
        console.error('Error parsing stored data:', error);
        clearSession();
      }
    }
    
    setLoading(false);
  }, []);

  const value = {
    userDetails,
    menuDetails,
    permissions,
    loading,
    setSession,
    clearSession,
    hasPermission,
    isAuthenticated: !!userDetails,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContext;
