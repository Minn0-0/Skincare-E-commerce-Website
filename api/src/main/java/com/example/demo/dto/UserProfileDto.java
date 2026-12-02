package com.example.demo.dto;

public record UserProfileDto(
        String id,
        String username,
        String email,
        String phoneNumber,
        String address
) {
}
