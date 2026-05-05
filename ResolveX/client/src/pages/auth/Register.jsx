import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import authService from '../../services/authService';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '', email: '', password: '', confirmPassword: '', role: 'Student', department: 'CSE'
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const departments = ['CSE', 'IT', 'ECE', 'CCE', 'EEE', 'Management', 'Admin'];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }
        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);
        try {
            await authService.register(formData.name, formData.email, formData.password, formData.role, formData.department);
            // Auto login after register
            const user = await login(formData.email, formData.password, formData.role);
            switch (user.role) {
                case 'Student': navigate('/student/dashboard'); break;
                case 'Parent': navigate('/parent/dashboard'); break;
                case 'Staff': navigate('/staff/dashboard'); break;
                default: navigate('/');
            }
        } catch (err) {
            setError(err.response?.data || 'Registration failed. Email may already be registered.');
        } finally {
            setLoading(false);
        }
    };

    const inputStyle = {
        width: '100%', padding: '0.75rem 1rem',
        border: '1px solid #cbd5e1', borderRadius: '0.5rem',
        outline: 'none', transition: 'all 0.2s', boxSizing: 'border-box'
    };

    const labelStyle = {
        display: 'block', fontSize: '0.875rem',
        fontWeight: '500', color: '#334155', marginBottom: '0.5rem'
    };

    return (
        <div style={{
            background: 'linear-gradient(135deg, #f0fdf4 0%, #f0f9ff 100%)',
            minHeight: '100vh', display: 'flex',
            alignItems: 'center', justifyContent: 'center', padding: '2rem 0'
        }}>
            <div style={{
                background: 'white', padding: '3rem', borderRadius: '1rem',
                boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)',
                width: '100%', maxWidth: '460px'
            }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '2rem', fontWeight: '800', color: '#1e293b', marginBottom: '0.5rem' }}>Create Account</h1>
                    <p style={{ color: '#64748b' }}>Join ResolveX today</p>
                </div>

                {error && (
                    <div style={{
                        background: '#fee2e2', color: '#991b1b',
                        padding: '0.75rem', borderRadius: '0.5rem',
                        marginBottom: '1.5rem', fontSize: '0.875rem'
                    }}>{error}</div>
                )}

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1.25rem' }}>
                        <label style={labelStyle}>Full Name</label>
                        <input
                            type="text" style={inputStyle}
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required placeholder="Enter your full name"
                        />
                    </div>

                    <div style={{ marginBottom: '1.25rem' }}>
                        <label style={labelStyle}>Email Address</label>
                        <input
                            type="email" style={inputStyle}
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required placeholder="name@resolvex.com"
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
                        <div>
                            <label style={labelStyle}>Role</label>
                            <select
                                style={inputStyle}
                                value={formData.role}
                                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                            >
                                <option value="Student">Student</option>
                                <option value="Parent">Parent</option>
                                <option value="Staff">Staff</option>
                            </select>
                        </div>
                        <div>
                            <label style={labelStyle}>Department</label>
                            <select
                                style={inputStyle}
                                value={formData.department}
                                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                            >
                                {departments.map(d => <option key={d} value={d}>{d}</option>)}
                            </select>
                        </div>
                    </div>

                    <div style={{ marginBottom: '1.25rem' }}>
                        <label style={labelStyle}>Password</label>
                        <input
                            type="password" style={inputStyle}
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            required placeholder="Min 6 characters"
                        />
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <label style={labelStyle}>Confirm Password</label>
                        <input
                            type="password" style={inputStyle}
                            value={formData.confirmPassword}
                            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                            required placeholder="Re-enter your password"
                        />
                    </div>

                    <button
                        type="submit" disabled={loading}
                        style={{
                            width: '100%', padding: '0.875rem',
                            background: loading ? '#94a3b8' : '#2563eb',
                            color: 'white', border: 'none', borderRadius: '0.5rem',
                            fontWeight: '600', fontSize: '1rem',
                            cursor: loading ? 'not-allowed' : 'pointer',
                            transition: 'background 0.2s',
                            boxShadow: '0 4px 6px -1px rgba(37,99,235,0.2)'
                        }}
                    >
                        {loading ? 'Creating Account...' : 'Create Account'}
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#64748b', fontSize: '0.875rem' }}>
                    Already have an account?{' '}
                    <Link to="/login" style={{ color: '#2563eb', fontWeight: '600', textDecoration: 'none' }}>
                        Sign In
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
