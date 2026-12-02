package com.example.demo.dto;

public record UpdateProfileDto(
        String username,
        String email,
        String phoneNumber,
        String address,
        String password
) {

}
