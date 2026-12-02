package com.example.demo.dto;

import com.example.demo.entity.User;

import java.util.UUID;

public record RoleDto(
        UUID id,
        String roleName
) {
}
