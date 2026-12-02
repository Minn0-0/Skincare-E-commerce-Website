package com.example.demo.dto;

import java.math.BigDecimal;
import java.util.UUID;

public record StaffOrderItemDto(
        UUID id,
        String productName,
        String productImage,
        int quantity,
        BigDecimal price,
        String categoryName,
        String brandName
) {}
