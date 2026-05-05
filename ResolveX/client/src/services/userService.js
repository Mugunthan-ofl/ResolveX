import api from './api';

const getUsers = async () => {
    const response = await api.get('/users');
    return response.data;
};

const deleteUser = async (id) => {
    const response = await api.delete(`/users/${id}`);
    return response.data;
};

const registerUser = async (userData) => {
    const response = await api.post('/users', userData);
    return response.data;
};

const changePassword = async (currentPassword, newPassword) => {
    const response = await api.patch('/users/change-password', { currentPassword, newPassword });
    return response.data;
};

const userService = {
    getUsers,
    deleteUser,
    registerUser,
    changePassword
};

export default userService;
