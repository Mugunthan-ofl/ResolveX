import { useState, useEffect } from 'react';
import userService from '../../services/userService';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { FaTrash, FaUserPlus } from 'react-icons/fa';

const ManageUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);

    // Add User Form State
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'Student',
        department: 'General'
    });

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const data = await userService.getUsers();
            setUsers(data);
        } catch (error) {
            console.error('Error fetching users:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                await userService.deleteUser(id);
                setUsers(users.filter(u => u.id !== id));
            } catch (error) {
                console.error('Error deleting user:', error);
                alert('Failed to delete user');
            }
        }
    };

    const handleAddUser = async (e) => {
        e.preventDefault();
        try {
            await userService.registerUser(formData);
            setShowForm(false);
            setFormData({ name: '', email: '', password: '', role: 'Student', department: 'General' });
            fetchUsers();
            alert('User added successfully');
        } catch (error) {
            console.error('Error adding user:', error);
            alert('Failed to add user');
        }
    };

    return (
        <DashboardLayout>
            <div className="page-header">
                <div>
                    <h1 className="page-title">Manage Users</h1>
                    <p style={{ color: '#6b7280' }}>Add, view, and remove system users</p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={() => setShowForm(!showForm)}
                >
                    <FaUserPlus style={{ marginRight: '0.5rem' }} /> {showForm ? 'Cancel' : 'Add User'}
                </button>
            </div>

            {showForm && (
                <div className="form-container">
                    <h2 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Add New User</h2>
                    <form onSubmit={handleAddUser}>
                        <div className="form-group">
                            <label>Name</label>
                            <input
                                type="text"
                                className="form-input"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                className="form-input"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Password</label>
                            <input
                                type="password"
                                className="form-input"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                required
                            />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div className="form-group">
                                <label>Role</label>
                                <select
                                    className="form-select"
                                    value={formData.role}
                                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                >
                                    <option value="Student">Student</option>
                                    <option value="Parent">Parent</option>
                                    <option value="Staff">Staff</option>
                                    <option value="Admin">Admin</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Department</label>
                                <select
                                    className="form-select"
                                    value={formData.department}
                                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                                >
                                    <option value="CSE">CSE</option>
                                    <option value="IT">IT</option>
                                    <option value="ECE">ECE</option>
                                    <option value="CCE">CCE</option>
                                    <option value="EEE">EEE</option>
                                    <option value="Management">Management</option>
                                    <option value="Admin">Admin</option>
                                    <option value="General">General</option>
                                </select>
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary">Create User</button>
                    </form>
                </div>
            )}

            <div style={{ background: 'white', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Department</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id}>
                                <td style={{ fontWeight: '500' }}>{user.name}</td>
                                <td style={{ color: '#6b7280' }}>{user.email}</td>
                                <td>
                                    <span className={`status-badge`} style={{
                                        background: '#f3f4f6',
                                        color: '#374151',
                                        border: '1px solid #e5e7eb'
                                    }}>
                                        {user.role}
                                    </span>
                                </td>
                                <td>{user.department}</td>
                                <td>
                                    <button
                                        className="btn"
                                        style={{ color: '#ef4444', padding: '0.25rem 0.5rem' }}
                                        onClick={() => handleDelete(user.id)}
                                        title="Delete User"
                                    >
                                        <FaTrash />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {users.length === 0 && !loading && (
                    <div style={{ padding: '2rem', textAlign: 'center', color: '#6b7280' }}>
                        No users found.
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
};

export default ManageUsers;
