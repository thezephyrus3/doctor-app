export type Doctor = {
    id: number;
    name: string;
    email: string;
    specialization: string | null;
    bio: string | null;
    consultation_fee: number | null;
}

export type DoctorProfile = {
    // data: any;

    data: {
        id: number;
        specialization: string | null;
        bio: string | null;
        consultation_fee: number | null;
        doctor: {
        id: number;
        name: string;
        email:string;
        role: string;
    }
    }

}