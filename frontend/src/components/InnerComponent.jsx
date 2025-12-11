import Users from '../models/UserModel.js'
import Employees from '../models/Employee.js'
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
                <Route path="/users" element={<Users.Grid />} /> {/* /users */}
                <Route path="/users/:id" element={<Users.Form />} /> {/* /users/1 */}
                <Route path="/employees" element={<Employees.Grid />} /> {/* /employees */}
                <Route path="/employees/:id" element={<Employees.Form />} /> {/* /employees/1 */}
            </Routes>
        </RouterProvider>
        </>
    );
}