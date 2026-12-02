package com.example.demo.dao;

import com.example.demo.entity.Role;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface RoleDao extends JpaRepository<Role, UUID>
{
    Optional<Role> findByRoleName(String roleName);
}
