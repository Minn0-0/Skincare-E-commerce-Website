package com.example.demo.dto;

import com.example.demo.entity.Products;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

public record ProductRequestDto(
        String name,
        String description,
        BigDecimal price,
        int stock_quantity,
        LocalDate expiredDate,
        Products.SkinType skinType,
        Products.StockStatus stockStatus,
        String productImage,
        UUID categoryId,
        UUID brandId
) {}
