import { type User } from "./user";
import { type Doctor } from "./doctor";


export type AppointmentStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';


export type Appointment = {
    id: number;
    patient: User;
    doctor: Doctor;
    appointment_date: string;
    start_time: string;
    end_time: string;
    status: AppointmentStatus;
    notes: string | null;
};