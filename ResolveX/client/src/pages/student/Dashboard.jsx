import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import complaintService from '../../services/complaintService';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StatusBadge from '../../components/common/StatusBadge';
import PriorityBadge from '../../components/common/PriorityBadge';
import ComplaintHeatmap from '../../components/common/ComplaintHeatmap';

const StudentDashboard = () => {
    const { user } = useAuth();
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        rollNumber: '',
        description: '',
        category: 'CSE',
        department: 'CSE'
    });
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchComplaints();
        const interval = setInterval(fetchComplaints, 30000);
        return () => clearInterval(interval);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user.id, user._id]);

    const fetchComplaints = async () => {
        try {
            const data = await complaintService.getComplaintsByUser(user.id || user._id);
            setComplaints(data);
        } catch (error) {
            console.error('Error fetching complaints', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await complaintService.createComplaint(formData);
            setMessage({ type: 'success', text: 'Complaint submitted successfully!' });
            setShowForm(false);
            setFormData({ title: '', rollNumber: '', description: '', category: 'CSE', department: 'CSE' });
            fetchComplaints();
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            console.error(err);
            setMessage({ type: 'error', text: 'Failed to submit complaint.' });
        }
    };

    return (
        <DashboardLayout>
            <div className="page-header">
                <div>
                    <h1 className="page-title">My Complaints</h1>
                    <p style={{ color: '#6b7280' }}>Manage and track your reported issues</p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={() => setShowForm(!showForm)}
                >
                    {showForm ? 'Cancel' : '+ New Complaint'}
                </button>
            </div>

            {message && (
                <div style={{
                    padding: '1rem',
                    marginBottom: '1rem',
                    borderRadius: '0.5rem',
                    backgroundColor: message.type === 'success' ? '#d1fae5' : '#fee2e2',
                    color: message.type === 'success' ? '#065f46' : '#991b1b'
                }}>
                    {message.text}
                </div>
            )}

            {showForm && (
                <div className="form-container">
                    <h2 style={{ marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: '600' }}>File a New Complaint</h2>
                    <form onSubmit={handleCreate}>
                        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                            <div className="form-group">
                                <label>Title</label>
                                <input
                                    className="form-input"
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    required
                                    placeholder="Brief summary of the issue"
                                />
                            </div>
                            <div className="form-group">
                                <label>Roll Number</label>
                                <input
                                    className="form-input"
                                    type="text"
                                    value={formData.rollNumber}
                                    onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
                                    required
                                    placeholder="e.g. 21CS101"
                                    maxLength="7"
                                    pattern="[a-zA-Z0-9]{7}"
                                    title="7 alphanumeric characters"
                                />
                            </div>
                        </div>
                        <div className="form-group" style={{ marginBottom: '1rem' }}>
                            <label>Description</label>
                            <textarea
                                className="form-textarea"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                required
                                rows="4"
                                placeholder="Detailed description..."
                            ></textarea>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                            <div className="form-group">
                                <label>Category</label>
                                <select
                                    className="form-select"
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                >
                                    <option value="CSE">CSE</option>
                                    <option value="IT">IT</option>
                                    <option value="ECE">ECE</option>
                                    <option value="CCE">CCE</option>
                                    <option value="EEE">EEE</option>
                                    <option value="Management">Management</option>
                                    <option value="Admin">Admin</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Assign To (Department)</label>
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
                                </select>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button type="submit" className="btn btn-primary">Submit Complaint</button>
                            <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
                        </div>
                    </form>
                </div>
            )}

            {!loading && <ComplaintHeatmap complaints={complaints} />}

            {loading ? <p>Loading complaints...</p> : (
                <div className="card-grid">
                    {complaints.map(c => (
                        <div key={c.id} className="complaint-card" style={{ border: c.status === 'Resolved' ? '2px solid #86efac' : undefined }}>
                            {c.status === 'Resolved' && (
                                <div style={{
                                    background: '#f0fdf4',
                                    border: '1px solid #bbf7d0',
                                    borderRadius: '0.375rem',
                                    padding: '0.6rem 1rem',
                                    marginBottom: '0.75rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    color: '#15803d',
                                    fontWeight: '600',
                                    fontSize: '0.875rem'
                                }}>
                                    ✔ Your complaint has been resolved by the Admin.
                                </div>
                            )}
                            <div className="card-header">
                                <h3 className="card-title">{c.title}</h3>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <StatusBadge status={c.status} />
                                </div>
                            </div>

                            <div className="card-meta">
                                <span>Dept: {c.department}</span>
                                <span>•</span>
                                <span>{new Date(c.createdAt).toLocaleDateString()}</span>
                                <span>•</span>
                                <PriorityBadge priority={c.priority} />
                            </div>

                            <p style={{ color: '#4b5563', marginBottom: '1rem', lineHeight: '1.5' }}>
                                {c.description.length > 100 ? c.description.substring(0, 100) + '...' : c.description}
                            </p>

                            {c.comments.length > 0 && (
                                <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid #e5e7eb' }}>
                                    <p style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#6b7280', marginBottom: '0.5rem' }}>LATEST REMARK</p>
                                    <div style={{ background: '#f9fafb', padding: '0.75rem', borderRadius: '0.375rem', fontSize: '0.875rem' }}>
                                        <span style={{ fontWeight: '600', color: '#111827' }}>{c.comments[c.comments.length - 1].user}: </span>
                                        <span style={{ color: '#4b5563' }}>{c.comments[c.comments.length - 1].text}</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                    {complaints.length === 0 && (
                        <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '3rem', color: '#9ca3af', border: '2px dashed #e2e8f0', borderRadius: '0.5rem' }}>
                            <p>No complaints found. Create one to get started.</p>
                        </div>
                    )}
                </div>
            )}
        </DashboardLayout>
    );
};

export default StudentDashboard;
