import api from './api';

const sanitizePathParam = (param) => encodeURIComponent(String(param).trim());

const getAllComplaints = async () => {
    const response = await api.get('/complaints');
    return response.data;
};

const getComplaintsByUser = async (userId) => {
    const response = await api.get(`/complaints/user/${sanitizePathParam(userId)}`);
    return response.data;
};

const getComplaintsByDepartment = async (department) => {
    const response = await api.get(`/complaints/department/${sanitizePathParam(department)}`);
    return response.data;
};

const createComplaint = async (complaintData) => {
    const response = await api.post('/complaints', complaintData);
    return response.data;
};

const updateComplaint = async (id, updateData) => {
    const response = await api.put(`/complaints/${sanitizePathParam(id)}`, updateData);
    return response.data;
};

const addComment = async (id, commentData) => {
    const response = await api.post(`/complaints/${sanitizePathParam(id)}/comment`, commentData);
    return response.data;
};

const complaintService = {
    getAllComplaints,
    getComplaintsByUser,
    getComplaintsByDepartment,
    createComplaint,
    updateComplaint,
    addComment
};

export default complaintService;
