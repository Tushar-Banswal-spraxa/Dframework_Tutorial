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
  };

  const clearSession = () => {
    setUserDetails(null);
    setMenuDetails([]);
    setPermissions({});
  };

  const hasPermission = (moduleId, permissionNumber) => {
    if (!permissions[moduleId]) return false;
    const permKey = `Permission${permissionNumber}`;
    return permissions[moduleId][permKey] === true || permissions[moduleId][permKey] === 1;
  };

  useEffect(() => {
    // Check session from server on mount/hard reload
    const checkSession = async () => {
      try {
        const response = await fetch('/api/auth/login', {
          method: 'GET',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        const data = await response.json();

        if (data.success && data.userDetails) {
          // Session exists on server, restore it
          setUserDetails(data.userDetails);
          setMenuDetails(data.menuDetails || []);
          
          // Convert permissions array to object if needed
          let permissionsObj = data.permissions || {};
          if (Array.isArray(data.permissions)) {
            permissionsObj = {};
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
        } else {
          // No session on server, clear session
          clearSession();
        }
      } catch (error) {
        console.error('Error checking session:', error);
        // Clear session if request fails
        clearSession();
      } finally {
        setLoading(false);
      }
    };

    checkSession();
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
