package com.example.demo.dto;

import com.example.demo.entity.User;

import java.time.LocalDateTime;
import java.util.UUID;

public record ReviewDto(
        UUID id,
        Integer rating,
        String comment,
        LocalDateTime createdAt,
        String username
) {
}
