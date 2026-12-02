package com.example.demo.dto;

public record CreateUserDto(
        String username,
        String email,
        String password,
        String phoneNumber,
        String address
) {
}
