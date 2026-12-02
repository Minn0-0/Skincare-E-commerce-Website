import axios from "axios";
import type {StaffDto,UserDto,CreateStaffDto} from "../dto/Dto.ts";


const API_URL = "http://localhost:8080/api/product";

export const getAllStaff = async (): Promise<StaffDto[]> => {
    const response = await axios.get<StaffDto[]>(`${API_URL}/all-staff`);
    return response.data;
};

export const createStaff = async (data: CreateStaffDto): Promise<void> => {
    await axios.post(`${API_URL}/create-staff`, data);
};

export const deleteStaff = async (id: string): Promise<void> => {
    await axios.delete(`${API_URL}/staff/${id}`);
};

export const getAllCustomers = async (): Promise<UserDto[]> => {
    const response = await axios.get<UserDto[]>(`${API_URL}/all-users`);
    return response.data;
};

export const deleteCustomer = async (id: string): Promise<void> => {
    await axios.delete(`${API_URL}/users/${id}`);
};