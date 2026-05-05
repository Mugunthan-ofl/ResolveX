import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import StudentDashboard from '../pages/student/Dashboard';
import ParentDashboard from '../pages/parent/Dashboard';
import StaffDashboard from '../pages/staff/Dashboard';
import AdminDashboard from '../pages/admin/Dashboard';
import DeptAdminDashboard from '../pages/admin/DeptAdminDashboard';
import ManageUsers from '../pages/admin/ManageUsers';
import Profile from '../pages/common/Profile';
import { AuthProvider } from '../context/AuthContext';

const AppRoutes = () => {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    <Route element={<ProtectedRoute allowedRoles={['Student']} />}>
                        <Route path="/student/dashboard" element={<StudentDashboard />} />
                    </Route>

                    <Route element={<ProtectedRoute allowedRoles={['Parent']} />}>
                        <Route path="/parent/dashboard" element={<ParentDashboard />} />
                    </Route>

                    <Route element={<ProtectedRoute allowedRoles={['Staff']} />}>
                        <Route path="/staff/dashboard" element={<StaffDashboard />} />
                    </Route>

                    <Route element={<ProtectedRoute allowedRoles={['Admin']} />}>
                        <Route path="/admin/dashboard" element={<AdminDashboard />} />
                        <Route path="/admin/dept-dashboard" element={<DeptAdminDashboard />} />
                        <Route path="/admin/users" element={<ManageUsers />} />
                    </Route>

                    <Route element={<ProtectedRoute />}>
                        <Route path="/profile" element={<Profile />} />
                    </Route>

                    <Route path="/" element={<Navigate to="/login" replace />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
};

export default AppRoutes;
