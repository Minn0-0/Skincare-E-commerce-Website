
import type { ReviewDto } from "../dto/ReviewDto.ts";
import type { CreateReviewRequest } from "../dto/CreateReviewRequest.ts";
import axiosClient from "../../auth/api/axiosClient.ts";

export const ReviewApi = {
    getReviews: async (): Promise<ReviewDto[]> => {
        const response = await axiosClient.get<ReviewDto[]>("/product/reviews");
        return response.data;
    },

    createReview: async (request: CreateReviewRequest): Promise<ReviewDto> => {
        const response = await axiosClient.post<ReviewDto>("/product/save-review", request);
        return response.data;
    }
};