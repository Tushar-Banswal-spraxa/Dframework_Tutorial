import Users from '../models/UserModel.js'
import { Routes, Route, useNavigate, useParams } from 'react-router-dom'
import { RouterProvider } from '@durlabh/dframework-ui';

export default function InnerComponent() {
    const navigate = useNavigate();
    const contextValue = {
        pathname: location.pathname,
        navigate: navigate,
        useParams
    };
    
    return (
        <>
        <RouterProvider value={contextValue}>
            <Routes>
                <Route path="/users" element={<Users.Grid />} />
                <Route path="/users/:id" element={<Users.Form />} />
            </Routes>
        </RouterProvider>
        </>
    );
}