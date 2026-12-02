package com.example.demo.dao;

import com.example.demo.entity.Cart;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface CartDao extends JpaRepository<Cart,UUID>
{
    Optional<Cart> findByUserId(UUID userId);
}
