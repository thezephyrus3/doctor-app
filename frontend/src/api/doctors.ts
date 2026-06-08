import api from './axios';
import { type Doctor, type DoctorProfile } from '@/types/doctor';
import { type Availability } from '@/types/availability';
import { type PaginatedResponse } from '@/types/pagination';

export const getDoctors = (page: number = 1) =>
    api.get<PaginatedResponse<Doctor>>(`/doctors?page=${page}`);

export const getDoctor = (id: number) =>
    api.get<{ data: Doctor; availabilities: Availability[] }>(`/doctors/${id}`);

export const getMyProfile = () =>
    api.get<DoctorProfile>('/profile').catch((err) => {
        if (err.response?.status === 404) {
            return {data: null}
        }
        throw err;
    });

export const upsertProfile = (data: {
    specialization: string;
    bio?: string;
    consultation_fee: number;
}) => api.post<DoctorProfile>('/profile', data);