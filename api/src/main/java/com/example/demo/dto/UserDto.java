package com.example.demo.dto;

import com.example.demo.dao.RoleDao;
import com.example.demo.entity.Role;

import java.time.LocalDateTime;
import java.util.Set;
import java.util.UUID;

public record UserDto(
        UUID id,
        String username,
        String email,
        String phoneNumber,
        String address
         // Or use a RoleDto if you need more than just role names
) {
}
