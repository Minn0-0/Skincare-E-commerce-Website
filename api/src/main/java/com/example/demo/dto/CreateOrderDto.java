package com.example.demo.dto;

import com.example.demo.entity.Orders.PaymentMethod;
public record CreateOrderDto(
        String address,
        String phoneNumber,
        PaymentMethod paymentMethod,
        String transactionId,
        String image
) {}
