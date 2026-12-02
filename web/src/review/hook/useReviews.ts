import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {ReviewApi} from "../api/ReviewApi.ts";
import type { CreateReviewRequest } from "../dto/CreateReviewRequest.ts";

export function useReviews() {
    return useQuery({
        queryKey: ["reviews"],
        queryFn: ReviewApi.getReviews
    });
}

export function useCreateReview() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (request: CreateReviewRequest) => ReviewApi.createReview(request),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["reviews"] });
        }
    });
}