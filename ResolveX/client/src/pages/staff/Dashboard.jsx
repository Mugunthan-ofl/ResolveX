import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import complaintService from '../../services/complaintService';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StatusBadge from '../../components/common/StatusBadge';
import PriorityBadge from '../../components/common/PriorityBadge';
import ComplaintHeatmap from '../../components/common/ComplaintHeatmap';

const StaffDashboard = () => {
    const { user } = useAuth();
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [commentText, setCommentText] = useState('');
    const [activeComplaint, setActiveComplaint] = useState(null);
    const [filter, setFilter] = useState('All');

    useEffect(() => {
        const fetchComplaints = async () => {
            try {
                const data = await complaintService.getComplaintsByDepartment(user.department);
                setComplaints(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchComplaints();
        const interval = setInterval(fetchComplaints, 30000);
        return () => clearInterval(interval);
    }, [user.department]);

    const handleStatusUpdate = async (id, newStatus) => {
        try {
            await complaintService.updateComplaint(id, { status: newStatus });
            setComplaints(complaints.map(c => c.id === id ? { ...c, status: newStatus } : c));
        } catch (err) {
            console.error(err);
            alert('Failed to update status');
        }
    };

    const handleAddComment = async (id) => {
        if (!commentText.trim()) return;
        try {
            const updated = await complaintService.addComment(id, { text: commentText });
            setComplaints(complaints.map(c => c.id === id ? updated : c));
            setCommentText('');
            setActiveComplaint(null);
        } catch (err) {
            console.error(err);
            alert('Failed to add comment');
        }
    };

    const filteredComplaints = filter === 'All'
        ? complaints
        : complaints.filter(c => c.status === filter);

    return (
        <DashboardLayout>
            <div className="page-header">
                <div>
                    <h1 className="page-title">{user.department} Department</h1>
                    <p style={{ color: '#6b7280' }}>Manage assigned complaints and requests</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <span style={{ fontWeight: '500', color: '#374151' }}>Filter:</span>
                    <select
                        className="form-select"
                        style={{ padding: '0.5rem', width: 'auto' }}
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                    >
                        <option value="All">All Requests</option>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                    </select>
                </div>
            </div>

            {!loading && <ComplaintHeatmap complaints={complaints} />}

            {loading ? <p>Loading tasks...</p> : (
                <div style={{ display: 'grid', gap: '1.5rem' }}>
                    {filteredComplaints.map(c => (
                        <div key={c.id} style={{
                            background: 'white',
                            padding: '1.5rem',
                            borderRadius: '0.5rem',
                            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                            borderLeft: `4px solid ${c.status === 'Resolved' ? '#16a34a' : c.priority === 'High' ? '#ef4444' : c.priority === 'Medium' ? '#f59e0b' : '#10b981'}`
                        }}>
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
                                    ✔ This complaint has been marked as Resolved.
                                </div>
                            )}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
                                        <h3 style={{ fontSize: '1.125rem', fontWeight: '600' }}>{c.title}</h3>
                                        <span style={{ fontSize: '0.75rem', color: '#6b7280', background: '#f3f4f6', padding: '0.125rem 0.5rem', borderRadius: '4px' }}>#{c.id}</span>
                                    </div>
                                    <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                                        Reported by <span style={{ fontWeight: '500', color: '#374151' }}>{c.creatorName}</span> • {new Date(c.createdAt).toLocaleDateString()}
                                    </p>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
                                    <PriorityBadge priority={c.priority} />
                                    <select
                                        value={c.status}
                                        onChange={(e) => handleStatusUpdate(c.id, e.target.value)}
                                        className={`status-badge status-${c.status.toLowerCase().replace(' ', '-')}`}
                                        style={{ border: 'none', cursor: 'pointer', fontSize: '0.75rem' }}
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="In Progress">In Progress</option>
                                        <option value="Resolved">Resolved</option>
                                        <option value="Rejected">Rejected</option>
                                    </select>
                                </div>
                            </div>

                            <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: '0.375rem', marginBottom: '1.5rem' }}>
                                <p style={{ color: '#374151', lineHeight: '1.6' }}>{c.description}</p>
                            </div>

                            <div>
                                <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.75rem', color: '#374151' }}>Activity & Remarks</h4>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem' }}>
                                    {c.comments.map((comm, idx) => (
                                        <div key={idx} style={{ display: 'flex', gap: '0.75rem', fontSize: '0.875rem' }}>
                                            <div style={{ minWidth: '80px', fontWeight: '600', color: '#111827' }}>{comm.user}</div>
                                            <div style={{ color: '#4b5563', background: '#f3f4f6', padding: '0.5rem 1rem', borderRadius: '0 0.5rem 0.5rem 0.5rem', flex: 1 }}>
                                                {comm.text}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <input
                                        type="text"
                                        placeholder="Add a remark or update..."
                                        className="form-input"
                                        value={activeComplaint === c.id ? commentText : ''}
                                        onChange={(e) => {
                                            setActiveComplaint(c.id);
                                            setCommentText(e.target.value);
                                        }}
                                        onKeyPress={(e) => e.key === 'Enter' && handleAddComment(c.id)}
                                        style={{ flex: 1 }}
                                    />
                                    <button
                                        className="btn btn-primary btn-sm"
                                        onClick={() => handleAddComment(c.id)}
                                    >
                                        Post
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                    {filteredComplaints.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '3rem', color: '#9ca3af', background: 'white', borderRadius: '0.5rem' }}>
                            <p>No complaints found matching filter.</p>
                        </div>
                    )}
                </div>
            )}
        </DashboardLayout>
    );
};

export default StaffDashboard;
