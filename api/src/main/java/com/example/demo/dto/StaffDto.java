package com.example.demo.dto;

import java.util.UUID;

public record StaffDto(
        UUID id,
        String username,
        String email,
        String password,
        String phoneNumber,
        String address,
        String department
) {
}
