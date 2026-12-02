package com.example.demo.dto;

import com.example.demo.entity.Orders.PaymentMethod;
import com.example.demo.entity.Orders.OrderStatus;
import com.example.demo.entity.Orders.PaymentStatus;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public record StaffOrderDto(
        UUID id,
        String username,
        String userPhoneNumber,
        String phoneNumber,
        String email,
        String address,
        PaymentMethod paymentMethod,
        String transactionId,
        String image,
        BigDecimal totalAmount,
        OrderStatus orderStatus,
        PaymentStatus paymentStatus,
        LocalDateTime orderAt,
        List<StaffOrderItemDto> orderItems
) {}
