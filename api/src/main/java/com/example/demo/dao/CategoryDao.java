package com.example.demo.dao;

import com.example.demo.entity.Categories;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface CategoryDao extends JpaRepository<Categories, UUID>
{
}
