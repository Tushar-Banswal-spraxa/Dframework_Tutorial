import Users from '../models/UserModel.js'
import Employees from '../models/Employee.js'
import Login from '../pages/Login.jsx'
import Home from '../pages/Home.jsx'
import NavigationBar from './NavigationBar.jsx'
import { Routes, Route, useNavigate, useParams, Navigate, useLocation } from 'react-router-dom'
import { RouterProvider } from '@durlabh/dframework-ui';
import { useMemo } from 'react';
import { useAppContext } from '../contexts/AppContext.jsx';
import { CircularProgress, Box, IconButton, Typography } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import UserForm from './Forms/UserForm.jsx'
import SiteForm from './Forms/SiteForm.jsx'

// Protected Route Component with NavigationBar
const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, menuDetails, permissions, userDetails, loading, clearSession } = useAppContext();
    const navigate = useNavigate();

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
                <CircularProgress />
            </Box>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    const handleLogout = async () => {
        try {
            await fetch('/api/auth/logout', {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
        } catch (error) {
            console.error('Logout error:', error);
        }
        
        clearSession();
        navigate('/login');
    };

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh' }}>
            <NavigationBar 
                menuDetails={menuDetails} 
                permissions={permissions} 
                userDetails={userDetails} 
            />
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    width: { sm: `calc(100% - 240px)` },
                    ml: { sm: '240px' },
                    mt: { xs: '64px', sm: 0 }, // Offset for mobile AppBar
                }}
            >
                {/* Top Bar with Logout */}
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'flex-end',
                        p: 2,
                        borderBottom: '1px solid rgba(0, 0, 0, 0.12)',
                        backgroundColor: 'white',
                        gap: 2,
                    }}
                >
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        {userDetails?.user?.Username || userDetails?.username || 'User'}
                    </Typography>
                    <IconButton
                        onClick={handleLogout}
                        color="error"
                        size="small"
                        sx={{
                            '&:hover': {
                                backgroundColor: 'rgba(211, 47, 47, 0.08)',
                            },
                        }}
                    >
                        <LogoutIcon />
                    </IconButton>
                </Box>
                
                {/* Main Content */}
                <Box sx={{ flex: 1, p: 3 }}>
                    {children}
                </Box>
            </Box>
        </Box>
    );
};

export default function InnerComponent() {
    const navigate = useNavigate();
    const location = useLocation();
    
    const contextValue = useMemo(() => ({
        pathname: location.pathname,
        navigate: navigate,
        useParams
    }), [location.pathname, navigate]);
    
    return (
        <>
        <RouterProvider value={contextValue}>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route 
                    path="/" 
                    element={
                        <ProtectedRoute>
                            <Home />
                        </ProtectedRoute>
                    } 
                />
                <Route 
                    path="/users" 
                    element={
                        <ProtectedRoute>
                            <Users.Grid />
                        </ProtectedRoute>
                    } 
                />
                <Route 
                    path="/users/:id" 
                    element={
                        <ProtectedRoute>
                            <UserForm />
                        </ProtectedRoute>
                    } 
                />
                <Route 
                    path="/employees" 
                    element={
                        <ProtectedRoute>
                            <Employees.Grid />
                        </ProtectedRoute>
                    } 
                />
                <Route 
                    path="/employees/:id" 
                    element={
                        <ProtectedRoute>
                            <Employees.Form />
                        </ProtectedRoute>
                    } 
                />
                <Route 
                    path="/users/:userId/:id" 
                    element={
                        <ProtectedRoute>
                            <SiteForm />
                        </ProtectedRoute>
                    } 
                />
            </Routes>
        </RouterProvider>
        </>
    );
}