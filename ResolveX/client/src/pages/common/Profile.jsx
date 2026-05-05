import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { FaUserCircle, FaEnvelope, FaIdBadge, FaBuilding, FaUserTag, FaLock } from 'react-icons/fa';
import userService from '../../services/userService';

const Profile = () => {
    const { user } = useAuth();
    const [showPasswordForm, setShowPasswordForm] = useState(false);
    const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
    const [message, setMessage] = useState({ text: '', type: '' });
    const [loading, setLoading] = useState(false);

    const handlePasswordChange = async (e) => {
        e.preventDefault();
        setMessage({ text: '', type: '' });

        if (passwordData.newPassword !== passwordData.confirmPassword) {
            setMessage({ text: 'New passwords do not match', type: 'error' });
            return;
        }
        if (passwordData.newPassword.length < 6) {
            setMessage({ text: 'New password must be at least 6 characters', type: 'error' });
            return;
        }

        setLoading(true);
        try {
            await userService.changePassword(passwordData.currentPassword, passwordData.newPassword);
            setMessage({ text: 'Password changed successfully!', type: 'success' });
            setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
            setShowPasswordForm(false);
        } catch (err) {
            setMessage({ text: err.response?.data?.message || 'Failed to change password', type: 'error' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <DashboardLayout>
            <div className="page-header">
                <div>
                    <h1 className="page-title">My Profile</h1>
                    <p style={{ color: '#6b7280' }}>Manage your account information</p>
                </div>
            </div>

            <div style={{
                background: 'white',
                borderRadius: '0.75rem',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                padding: '2rem',
                maxWidth: '800px',
                margin: '0 auto'
            }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem' }}>
                    <div style={{
                        width: '100px',
                        height: '100px',
                        background: '#e2e8f0',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '1rem',
                        fontSize: '3rem',
                        color: '#64748b'
                    }}>
                        <FaUserCircle />
                    </div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1e293b', marginBottom: '0.25rem' }}>{user.name}</h2>
                    <span style={{
                        background: '#eff6ff',
                        color: '#2563eb',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '9999px',
                        fontSize: '0.875rem',
                        fontWeight: '600'
                    }}>
                        {user.role}
                    </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                    <div className="form-group">
                        <label style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <FaEnvelope /> Email Address
                        </label>
                        <div style={{ padding: '0.75rem', background: '#f8fafc', borderRadius: '0.5rem', color: '#334155' }}>
                            {user.email}
                        </div>
                    </div>

                    <div className="form-group">
                        <label style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <FaBuilding /> Department
                        </label>
                        <div style={{ padding: '0.75rem', background: '#f8fafc', borderRadius: '0.5rem', color: '#334155' }}>
                            {user.department || 'N/A'}
                        </div>
                    </div>

                    <div className="form-group">
                        <label style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <FaIdBadge /> User ID
                        </label>
                        <div style={{ padding: '0.75rem', background: '#f8fafc', borderRadius: '0.5rem', color: '#334155' }}>
                            #{user.id || user._id}
                        </div>
                    </div>

                    <div className="form-group">
                        <label style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <FaUserTag /> Account Type
                        </label>
                        <div style={{ padding: '0.75rem', background: '#f8fafc', borderRadius: '0.5rem', color: '#334155' }}>
                            {user.role} Account
                        </div>
                    </div>
                </div>

                {/* Change Password Section */}
                <div style={{ marginTop: '2rem', borderTop: '1px solid #e2e8f0', paddingTop: '2rem' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem', color: '#1e293b' }}>Security</h3>

                    {message.text && (
                        <div style={{
                            padding: '0.75rem 1rem',
                            borderRadius: '0.5rem',
                            marginBottom: '1rem',
                            background: message.type === 'success' ? '#f0fdf4' : '#fef2f2',
                            color: message.type === 'success' ? '#16a34a' : '#dc2626',
                            border: `1px solid ${message.type === 'success' ? '#bbf7d0' : '#fecaca'}`
                        }}>
                            {message.text}
                        </div>
                    )}

                    {!showPasswordForm ? (
                        <button
                            className="btn btn-secondary"
                            onClick={() => { setShowPasswordForm(true); setMessage({ text: '', type: '' }); }}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        >
                            <FaLock /> Change Password
                        </button>
                    ) : (
                        <form onSubmit={handlePasswordChange} style={{ maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div className="form-group">
                                <label className="form-label">Current Password</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    value={passwordData.currentPassword}
                                    onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                                    required
                                    placeholder="Enter current password"
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">New Password</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    value={passwordData.newPassword}
                                    onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                                    required
                                    placeholder="Enter new password (min 6 characters)"
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Confirm New Password</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    value={passwordData.confirmPassword}
                                    onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                                    required
                                    placeholder="Confirm new password"
                                />
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button type="submit" className="btn btn-primary" disabled={loading}>
                                    {loading ? 'Saving...' : 'Save Password'}
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => { setShowPasswordForm(false); setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' }); setMessage({ text: '', type: '' }); }}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
};

export default Profile;
