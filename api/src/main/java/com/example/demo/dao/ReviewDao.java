package com.example.demo.dao;

import com.example.demo.entity.Reviews;
import com.example.demo.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface ReviewDao extends JpaRepository<Reviews, UUID>
{
}
