package com.example.demo.dao;

import com.example.demo.entity.Orders;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.UUID;

public interface OrderDao extends JpaRepository<Orders, UUID>
{
    List<Orders> findByUserId(UUID userId);

    List<Orders> findByUserUsername(String username);

    @Query("""
        SELECT o
        FROM Orders o
        WHERE (:orderStatus IS NULL OR o.orderStatus = :orderStatus)
        AND (:paymentStatus IS NULL OR o.paymentStatus = :paymentStatus)
        AND (:paymentMethod IS NULL OR o.paymentMethod = :paymentMethod)
        ORDER BY o.orderAt DESC
        """)
    List<Orders> findOrdersWithFilters(
            @Param("orderStatus") Orders.OrderStatus orderStatus,
            @Param("paymentStatus") Orders.PaymentStatus paymentStatus,
            @Param("paymentMethod") Orders.PaymentMethod paymentMethod
    );
}
