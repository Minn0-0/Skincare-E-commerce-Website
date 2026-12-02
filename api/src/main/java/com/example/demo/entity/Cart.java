package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Getter
@Setter
@NoArgsConstructor
public class Cart
{
    @Id
    @GeneratedValue
    private UUID id;
    private LocalDateTime createdAt  = LocalDateTime.now();

    @OneToOne
    @JoinColumn(name = "user_id")
    private User user;

    @OneToMany(mappedBy = "cart",orphanRemoval = true)
    private List<CartItems> cartItems = new ArrayList<>();
}
