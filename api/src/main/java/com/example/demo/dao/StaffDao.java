package com.example.demo.dao;

import com.example.demo.entity.Staff;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface StaffDao extends JpaRepository<Staff, UUID>
{
    boolean existsByDepartmentIgnoreCase(String department);
}
