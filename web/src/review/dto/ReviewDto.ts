

export interface ReviewDto {
    id: string;
    rating: number;
    comment: string;
    createdAt: string; // or Date if you parse it on the frontend
    username: string    // Make sure you also have a UserDto interface defined
}
