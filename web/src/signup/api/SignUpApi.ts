import type {CreateUserDto} from "../dto/CreateUserDto.ts";
import axios from "axios";

const API_URL = "http://localhost:8080/api/product";

export const createUser = async (data: CreateUserDto): Promise<void> => {
    await axios.post(`${API_URL}/create-user`, data);
};