package com.example.demo.dto;
import java.math.BigDecimal;
import java.util.UUID;

public record CartItemDto(
        UUID id,
        UUID productId,
        String productName,
        String productImage,
        BigDecimal price,
        int quantity
) {}
