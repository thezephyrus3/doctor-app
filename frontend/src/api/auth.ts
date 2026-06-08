import api from './axios';
import { type User } from '@/types/user';

type AuthResponse = {
    user: User;
    token: string;
};

export const register = (data: {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
}) => api.post<AuthResponse>('/register', data);

export const registerDoctor = (data: {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
}) => api.post<AuthResponse>('/register-doctor', data);

export const login = (data: {
    email: string;
    password: string;
}) => api.post<AuthResponse>('/login', data);

export const logout = () => api.post('/logout');

export const getMe = () => api.get<User>('/me');