package com.example.demo.dto;

import com.example.demo.entity.Orders.PaymentStatus;
import com.example.demo.entity.Orders.OrderStatus;
import com.example.demo.entity.Orders.PaymentMethod;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

public record UserOrderDto(
        UUID id,
        String address,
        String image,
        OrderStatus orderStatus,
        PaymentMethod paymentMethod,
        PaymentStatus paymentStatus,
        String phoneNumber,
        BigDecimal totalAmount,
        String transactionId,
        LocalDateTime orderAt
) {

}
