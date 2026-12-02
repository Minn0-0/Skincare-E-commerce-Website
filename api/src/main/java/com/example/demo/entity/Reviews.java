package com.example.demo.entity;


import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Getter
@Setter
@NoArgsConstructor
public class Reviews
{
    @Id
    @GeneratedValue
    private UUID id;
    private Integer rating;
    @Column(columnDefinition = "TEXT")
    private String comment;
    private LocalDateTime createdAt =  LocalDateTime.now();

    public Reviews(Integer rating, String comment)
    {
        this.rating = rating;
        this.comment = comment;
    }

    public Reviews(Integer rating, String comment,User user)
    {
        this.rating = rating;
        this.comment = comment;
        this.user=user;
    }

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;
}
