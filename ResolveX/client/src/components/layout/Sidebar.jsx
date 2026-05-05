import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FaUser, FaBuilding, FaChalkboardTeacher, FaFileAlt, FaSignOutAlt, FaCog, FaChartLine } from 'react-icons/fa';

const Sidebar = () => {
    const { user, logout } = useAuth();

    return (
        <aside className="sidebar">
            <div className="sidebar-header" style={{ marginBottom: '3rem' }}>
                <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <FaBuilding /> ResolveX
                </h2>
                <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>
                    {user.role === 'Admin' && user.department && user.department !== 'General'
                        ? `${user.department} Admin`
                        : `${user.role} Portal`}
                </p>
            </div>

            <nav className="nav-links" style={{ marginTop: '2rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {user.role === 'Student' && (
                    <>
                        <NavLink to="/student/dashboard" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} style={({ isActive }) => isActive ? { backgroundColor: 'rgba(255, 255, 255, 0.1)', color: '#fff' } : { color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <FaFileAlt /> Dashboard
                        </NavLink>
                        {/* Example new link */}
                        <NavLink to="/profile" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} style={({ isActive }) => isActive ? { backgroundColor: 'rgba(255, 255, 255, 0.1)', color: '#fff' } : { color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <FaUser /> Profile
                        </NavLink>
                    </>
                )}

                {user.role === 'Parent' && (
                    <>
                        <NavLink to="/parent/dashboard" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} style={({ isActive }) => isActive ? { backgroundColor: 'rgba(255, 255, 255, 0.1)', color: '#fff' } : { color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <FaChalkboardTeacher /> Dashboard
                        </NavLink>
                        {/* Example new link */}
                        <NavLink to="/profile" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} style={({ isActive }) => isActive ? { backgroundColor: 'rgba(255, 255, 255, 0.1)', color: '#fff' } : { color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <FaUser /> Profile
                        </NavLink>
                    </>
                )}

                {user.role === 'Staff' && (
                    <>
                        <NavLink to="/staff/dashboard" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} style={({ isActive }) => isActive ? { backgroundColor: 'rgba(255, 255, 255, 0.1)', color: '#fff' } : { color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <FaFileAlt /> Tasks Board
                        </NavLink>
                        <NavLink to="/profile" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} style={({ isActive }) => isActive ? { backgroundColor: 'rgba(255, 255, 255, 0.1)', color: '#fff' } : { color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <FaUser /> Profile
                        </NavLink>
                    </>
                )}

                {user.role === 'Admin' && (
                    <>
                        {user.department && user.department !== 'General' ? (
                            // Department Admin
                            <>
                                <NavLink to="/admin/dept-dashboard" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} style={({ isActive }) => isActive ? { backgroundColor: 'rgba(255, 255, 255, 0.1)', color: '#fff' } : { color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <FaChartLine /> {user.department} Dashboard
                                </NavLink>
                                <NavLink to="/profile" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} style={({ isActive }) => isActive ? { backgroundColor: 'rgba(255, 255, 255, 0.1)', color: '#fff' } : { color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <FaUser /> Profile
                                </NavLink>
                            </>
                        ) : (
                            // Super Admin
                            <>
                                <NavLink to="/admin/dashboard" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} style={({ isActive }) => isActive ? { backgroundColor: 'rgba(255, 255, 255, 0.1)', color: '#fff' } : { color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <FaChartLine /> Overview
                                </NavLink>
                                <NavLink to="/admin/users" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} style={({ isActive }) => isActive ? { backgroundColor: 'rgba(255, 255, 255, 0.1)', color: '#fff' } : { color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <FaUser /> Manage Users
                                </NavLink>
                                <NavLink to="/profile" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} style={({ isActive }) => isActive ? { backgroundColor: 'rgba(255, 255, 255, 0.1)', color: '#fff' } : { color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <FaUser /> Profile
                                </NavLink>
                                <div className="nav-link" style={{ color: '#64748b', cursor: 'not-allowed', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <FaCog /> Settings
                                </div>
                            </>
                        )}
                    </>
                )}
            </nav>



            <button onClick={logout} className="logout-btn" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <FaSignOutAlt /> Logout
            </button>
        </aside>
    );
};

export default Sidebar;
