export interface StaffDto {
    id: string;
    username: string;
    email: string;
    phoneNumber: string;
    address: string;
    department: string;
}

export interface UserDto {
    id: string;
    username: string;
    email: string;
    phoneNumber: string;
    address: string;
}

export interface CreateStaffDto {
    username: string;
    email: string;
    password: string;
    phoneNumber: string;
    address: string;
    department: string;
}