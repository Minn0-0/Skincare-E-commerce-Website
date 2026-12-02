package com.example.demo.dao;

import com.example.demo.entity.Brand;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface BrandDao extends JpaRepository<Brand, UUID>
{
}
