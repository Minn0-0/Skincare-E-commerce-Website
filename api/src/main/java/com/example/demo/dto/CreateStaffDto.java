package com.example.demo.dto;

public record CreateStaffDto(
        String username,
        String email,
        String password,
        String phoneNumber,
        String address,
        String department
) {}
