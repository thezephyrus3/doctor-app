export type UserRole = "admin" | "patient" | "doctor";

export type User = {
    id: number;
    name: string;
    email: string;
    role: UserRole;
}