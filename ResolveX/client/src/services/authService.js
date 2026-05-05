import api from './api';

const login = async (email, password, role) => {
    const response = await api.post('/auth/login', { email, password, role });
    if (response.data) {
        localStorage.setItem('user', JSON.stringify(response.data));
    }
    return response.data;
};

const register = async (name, email, password, role, department) => {
    const response = await api.post('/auth/register', { name, email, password, role, department });
    if (response.data) {
        localStorage.setItem('user', JSON.stringify(response.data));
    }
    return response.data;
};

const logout = () => {
    localStorage.removeItem('user');
};

const getCurrentUser = () => {
    return JSON.parse(localStorage.getItem('user'));
};

const authService = {
    login,
    register,
    logout,
    getCurrentUser
};

export default authService;
