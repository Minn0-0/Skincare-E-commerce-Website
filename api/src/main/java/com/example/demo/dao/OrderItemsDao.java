package com.example.demo.dao;

import com.example.demo.entity.OrderItems;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface OrderItemsDao extends JpaRepository<OrderItems, UUID>
{
}
