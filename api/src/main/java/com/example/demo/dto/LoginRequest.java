package com.example.demo.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;

public record LoginRequest(
        @NotEmpty(message = "Username or email is required")
        @NotBlank(message = "Username or email cannot be blank")
        String usernameEmail,
        @NotEmpty(message = "Password is required")
        @NotBlank(message = "Password cannot be blank")
        String password
){}
