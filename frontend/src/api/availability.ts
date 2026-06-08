import api from './axios';
import type { Availability, DayOfWeek } from '@/types/availability';

export const getAvailabilities = () =>
    api.get<{ data: Availability[] }>('/availabilities');

export const createAvailability = (data: {
    day_of_week: DayOfWeek;
    start_time: string;
    end_time: string;
}) => api.post<Availability>('/availabilities', data);

export const updateAvailability = (id: number, data: Partial<{
    day_of_week: DayOfWeek;
    start_time: string;
    end_time: string;
}>) => api.patch<Availability>(`/availabilities/${id}`, data);

export const deleteAvailability = (id: number) =>
    api.delete(`/availabilities/${id}`);