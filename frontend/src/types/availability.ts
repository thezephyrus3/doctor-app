export type DayOfWeek =
    | 'monday' | 'tuesday' | 'wednesday'
    | 'thursday' | 'friday' | 'saturday' | 'sunday';

export type Availability = {
    id: number;
    doctor_id: number;
    day_of_week: DayOfWeek;
    start_time: string;
    end_time: string;
};