package com.example.demo.dto;

import java.math.BigDecimal;
import java.util.UUID;

public record OrderItemDto(
        UUID id,
        int quantity,
        BigDecimal price,
        ProductInfo product
)
{
    public record ProductInfo(
            UUID id,
            String name,
            String productImage
    ) {}

}
