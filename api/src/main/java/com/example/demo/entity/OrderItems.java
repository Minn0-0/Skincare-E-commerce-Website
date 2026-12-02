package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.UUID;

@Entity
@Getter
@Setter
@NoArgsConstructor
@Table(name = "order_items")
public class OrderItems
{
    @Id
    @GeneratedValue
    private UUID id;
    private int quantity;
    private BigDecimal price;

    public OrderItems(int quantity, BigDecimal price)
    {
        this.quantity = quantity;
        this.price = price;
    }

    @ManyToOne
    @JoinColumn(name = "order_id")
    private Orders order;

    @ManyToOne
    @JoinColumn(name = "product_id")
    private Products product;
}
