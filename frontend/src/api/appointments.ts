import api from './axios';
import { type Appointment, type AppointmentStatus } from '@/types/appointment';
import { type PaginatedResponse } from '@/types/pagination';

export const getAppointments = () =>
    api.get<PaginatedResponse<Appointment>>('/appointments');

export const getAppointment = (id: number) =>
    api.get<Appointment>(`/appointments/${id}`);

export const bookAppointment = (data: {
    doctor_id: number;
    appointment_date: string;
    start_time: string;
    end_time: string;
    notes?: string;
}) => api.post<Appointment>('/appointments', data);

export const updateAppointmentStatus = (id: number, status: AppointmentStatus) =>
    api.patch<Appointment>(`/appointments/${id}`, { status });