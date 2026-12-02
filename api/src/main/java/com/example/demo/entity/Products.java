package com.example.demo.entity;


import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Getter
@Setter
@NoArgsConstructor
public class Products
{
    @Id
    @GeneratedValue
    private UUID id;
    private String name;
    private String description;
    private BigDecimal price;
    private int stockQuantity;
    @Enumerated(EnumType.STRING)
    private SkinType skinType;
    @Enumerated(EnumType.STRING)
    private StockStatus stockStatus;
    private LocalDate expiredDate;
    private LocalDate createdDate = LocalDate.now();
    @Column(columnDefinition = "TEXT")
    private String productImage;

    public Products(String name,String description,BigDecimal price,int stock_quantity,SkinType skinType,StockStatus stockStatus,LocalDate expiredDate,String productImage)
    {
        this.name = name;
        this.description = description;
        this.price = price;
        this.stockQuantity = stock_quantity;
        this.skinType = skinType;
        this.stockStatus = stockStatus;
        this.expiredDate = expiredDate;
        this.productImage = productImage;
    }

    @ManyToOne
    @JoinColumn(name = "category_id")
    private Categories category;

    @ManyToOne
    @JoinColumn(name = "brand_id")
    private Brand brand;

    @OneToMany(mappedBy = "product")
    private List<CartItems> cartItems = new ArrayList<>();

    @OneToMany(mappedBy = "product")
    private List<OrderItems> orderItems = new ArrayList<>();

    public enum StockStatus
    {
        INSTOCK,
        OUT_OF_STOCK,
    }

    public enum SkinType
    {
        NORMAL,
        DRY,
        OILY,
        COMBINATION,
        SENSITIVE,
        ALL
    }
}
