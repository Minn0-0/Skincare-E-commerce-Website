package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Getter
@Setter
@NoArgsConstructor
public class Orders
{
    @Id
    @GeneratedValue
    private UUID id;
    private BigDecimal totalAmount;
    private String address;
    private String transactionId;
    @Column(columnDefinition = "LONGTEXT")
    private String image;
    private String phoneNumber;
    private LocalDateTime orderAt = LocalDateTime.now();

    public Orders(BigDecimal totalAmount, String address, String transactionId, String image)
    {
        this.totalAmount = totalAmount;
        this.address = address;
        this.transactionId = transactionId;
        this.image = image;
    }

    @Enumerated(EnumType.STRING)
    private PaymentMethod paymentMethod;

    @Enumerated(EnumType.STRING)
    private OrderStatus orderStatus;

    @Enumerated(EnumType.STRING)
    private PaymentStatus paymentStatus;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    @OneToMany(mappedBy = "order", orphanRemoval = true)
    private List<OrderItems> orderItems = new ArrayList<>();

    public enum PaymentStatus
    {
        PENDING,
        PAID,
        FAILED,
        REFUNDED
    }

    public enum OrderStatus
    {
        PENDING,
        CONFIRMED,
        PROCESSING,
        DELIVERED,
        CANCELLED
    }

    public enum PaymentMethod
    {
        WAVEPAY,
        AYAPAY,
        KPAY,
        CASH_ON_DELIVERY
    }
}
