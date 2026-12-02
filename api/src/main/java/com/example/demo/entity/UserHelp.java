package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.UUID;

@Entity
@Getter
@Setter
@NoArgsConstructor
public class UserHelp
{
    @Id
    @GeneratedValue
    private UUID id;
    private String name;
    private String email;
    private String subject;
    @Column(columnDefinition = "TEXT")
    private String message;

    public UserHelp(String name, String email, String subject, String message)
    {
        this.name = name;
        this.email = email;
        this.subject = subject;
        this.message = message;
    }

}
