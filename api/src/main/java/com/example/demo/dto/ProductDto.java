package com.example.demo.dto;

import com.example.demo.entity.Categories;
import com.example.demo.entity.Products;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

public record ProductDto(
        UUID id,
        String name,
        String description,
        BigDecimal price,
        int stock_quantity,
        LocalDate expiredDate,
        Products.SkinType skinType,
        Products.StockStatus stockStatus,
        String productImage,
        CategoryDto category,
        BrandDto brand
)

{

}
