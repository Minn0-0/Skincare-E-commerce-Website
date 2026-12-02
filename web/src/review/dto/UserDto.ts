export interface UserDto {
    id: string;
    username: string;
    email: string;
    phoneNumber: string;
    address: string;
    createAt: string; // LocalDateTime maps to string (ISO format) in TypeScript
    roles: string[];  // Matches Set<String>
}