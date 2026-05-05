import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import complaintService from '../../services/complaintService';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StatusBadge from '../../components/common/StatusBadge';
import PriorityBadge from '../../components/common/PriorityBadge';

const DeptAdminDashboard = () => {
    const { user } = useAuth();
    const [complaints, setComplaints] = useState([]);
    const [filteredComplaints, setFilteredComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState({ status: 'All', priority: 'All' });

    const fetchComplaints = async () => {
        try {
            const data = await complaintService.getComplaintsByDepartment(user.department);
            setComplaints(data);
            setFilteredComplaints(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchComplaints();
        const interval = setInterval(fetchComplaints, 30000);
        return () => clearInterval(interval);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user.department]);

    useEffect(() => {
        let result = complaints;
        if (filter.status !== 'All') result = result.filter(c => c.status === filter.status);
        if (filter.priority !== 'All') result = result.filter(c => c.priority === filter.priority);
        setFilteredComplaints(result);
    }, [filter, complaints]);

    const handleUpdate = async (id, field, value) => {
        try {
            await complaintService.updateComplaint(id, { [field]: value });
            setComplaints(complaints.map(c => c.id === id ? { ...c, [field]: value } : c));
        } catch (err) {
            console.error(err);
            alert('Update failed');
        }
    };

    return (
        <DashboardLayout>
            <div className="page-header">
                <div>
                    <h1 className="page-title">{user.department} Department Dashboard</h1>
                    <p style={{ color: '#6b7280' }}>Complaints assigned to {user.department} department</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <select
                        className="form-select" style={{ width: 'auto' }}
                        value={filter.status}
                        onChange={(e) => setFilter({ ...filter, status: e.target.value })}
                    >
                        <option value="All">All Status</option>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                    </select>
                    <select
                        className="form-select" style={{ width: 'auto' }}
                        value={filter.priority}
                        onChange={(e) => setFilter({ ...filter, priority: e.target.value })}
                    >
                        <option value="All">All Priority</option>
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>
                </div>
            </div>

            <div className="card-grid" style={{ marginBottom: '2rem', gridTemplateColumns: 'repeat(4, 1fr)' }}>
                <div className="stat-card">
                    <span className="value">{complaints.length}</span>
                    <span className="label">Total</span>
                </div>
                <div className="stat-card">
                    <span className="value" style={{ color: '#d97706' }}>{complaints.filter(c => c.status === 'Pending').length}</span>
                    <span className="label">Pending</span>
                </div>
                <div className="stat-card">
                    <span className="value" style={{ color: '#2563eb' }}>{complaints.filter(c => c.status === 'In Progress').length}</span>
                    <span className="label">In Progress</span>
                </div>
                <div className="stat-card">
                    <span className="value" style={{ color: '#059669' }}>{complaints.filter(c => c.status === 'Resolved').length}</span>
                    <span className="label">Resolved</span>
                </div>
            </div>

            <div style={{ background: 'white', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th style={{ width: '50px' }}>ID</th>
                            <th>Title</th>
                            <th>Raised By</th>
                            <th>Status</th>
                            <th>Priority</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredComplaints.map(c => (
                            <tr key={c.id}>
                                <td style={{ fontWeight: '600' }}>#{c.id}</td>
                                <td>
                                    <div style={{ fontWeight: '500', color: '#111827' }}>{c.title}</div>
                                    <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>{c.description?.substring(0, 60)}...</div>
                                </td>
                                <td>
                                    <div style={{ fontWeight: '500' }}>{c.creatorName}</div>
                                    <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>{c.creatorRole}
                                        {c.rollNumber && <span style={{ color: '#6366f1' }}> #{c.rollNumber}</span>}
                                    </div>
                                </td>
                                <td>
                                    <select
                                        value={c.status}
                                        onChange={(e) => handleUpdate(c.id, 'status', e.target.value)}
                                        className={`status-badge status-${c.status.toLowerCase().replace(' ', '-')}`}
                                        style={{ border: 'none', cursor: 'pointer', appearance: 'none', paddingRight: '1rem' }}
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="In Progress">In Progress</option>
                                        <option value="Resolved">Resolved</option>
                                        <option value="Rejected">Rejected</option>
                                    </select>
                                </td>
                                <td>
                                    <select
                                        value={c.priority}
                                        onChange={(e) => handleUpdate(c.id, 'priority', e.target.value)}
                                        className="form-select"
                                        style={{ padding: '0.25rem', fontSize: '0.875rem', width: 'auto' }}
                                    >
                                        <option value="Low">Low</option>
                                        <option value="Medium">Medium</option>
                                        <option value="High">High</option>
                                    </select>
                                </td>
                                <td>
                                    {c.status === 'Resolved' ? (
                                        <button style={{
                                            background: '#dcfce7', color: '#16a34a',
                                            border: '1px solid #bbf7d0', borderRadius: '0.375rem',
                                            padding: '0.3rem 0.75rem', fontSize: '0.8rem',
                                            fontWeight: '600', cursor: 'default'
                                        }}>✔ Solved</button>
                                    ) : (
                                        <button
                                            onClick={() => handleUpdate(c.id, 'status', 'Resolved')}
                                            style={{
                                                background: '#f0fdf4', color: '#15803d',
                                                border: '1px solid #86efac', borderRadius: '0.375rem',
                                                padding: '0.3rem 0.75rem', fontSize: '0.8rem',
                                                fontWeight: '600', cursor: 'pointer'
                                            }}
                                            onMouseOver={e => e.currentTarget.style.background = '#dcfce7'}
                                            onMouseOut={e => e.currentTarget.style.background = '#f0fdf4'}
                                        >✔ Mark Solved</button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filteredComplaints.length === 0 && (
                    <div style={{ padding: '2rem', textAlign: 'center', color: '#6b7280' }}>
                        No complaints found for {user.department} department.
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
};

export default DeptAdminDashboard;
