package com.example.demo.dto;

import com.example.demo.entity.Orders.PaymentMethod;
import com.example.demo.entity.Orders.OrderStatus;
import com.example.demo.entity.Orders.PaymentStatus;
import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

public record OrderDto(
        UUID id,
        BigDecimal totalAmount,
        String address,
        String transactionId,
        String image,
        PaymentMethod paymentMethod,
        OrderStatus orderStatus,
        PaymentStatus paymentStatus,
        List<OrderItemDto> orderItems
) {}
